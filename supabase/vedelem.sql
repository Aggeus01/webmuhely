-- Londinium: AI-keret es heti level szabalyai. Az SQL Editorban egyben lefuttatni (ujrafuttathato).
-- Elotte kell: ai-koltseg.sql, ai-kerelmek.sql, heti-email.sql. A schema.sql is tartalmazza.

-- ---------- AI-keret ----------
-- a havi koltseg osszege (a szerver adja ossze, igy barmennyi felhasznalonal pontos)
create or replace function public.ai_month_cost() returns numeric
language sql stable security definer set search_path = public as $$
    select coalesce(sum(cost_usd), 0) from public.ai_usage where day >= date_trunc('month', current_date)::date
$$;

-- egy AI-hivas elott: ellenorzi a keretet, es rogton le is foglal belole egyet, igy az egyszerre erkezo keresek sem csusznak at.
-- p_total, p_mode_max: napi darabszam (-1 = korlatlan); p_budget: havi plafon dollarban (0 = nincs).
-- Valasz: '' = mehet, kulonben melyik keret fogyott el: 'total', 'mode', 'budget'.
create or replace function public.ai_usage_start(p_user uuid, p_mode text, p_total int, p_mode_max int, p_budget numeric) returns text
language plpgsql security definer set search_path = public as $$
declare u public.ai_usage;
begin
    insert into public.ai_usage (user_id, day) values (p_user, current_date) on conflict (user_id, day) do nothing;
    select * into u from public.ai_usage where user_id = p_user and day = current_date for update;
    if p_total >= 0 and u.calls >= p_total then return 'total'; end if;
    if p_mode_max >= 0 and coalesce((u.modes ->> p_mode)::int, 0) >= p_mode_max then return 'mode'; end if;
    if p_budget > 0 and public.ai_month_cost() >= p_budget then return 'budget'; end if;
    update public.ai_usage set calls = calls + 1,
        modes = modes || jsonb_build_object(p_mode, coalesce((modes ->> p_mode)::int, 0) + 1)
     where user_id = p_user and day = current_date;
    return '';
end $$;

-- a hivas utan: a tenyleges fogyasztas; p_refund: nem tortent AI-hivas (pl. hibas keres), a lefoglalt darab visszajar
create or replace function public.ai_usage_end(p_user uuid, p_day date, p_mode text, p_in bigint, p_out bigint, p_cost numeric, p_refund boolean) returns void
language sql security definer set search_path = public as $$
    update public.ai_usage set in_tok = in_tok + p_in, out_tok = out_tok + p_out, cost_usd = cost_usd + p_cost,
        calls = case when p_refund then greatest(0, calls - 1) else calls end,
        modes = case when not p_refund then modes
                     when coalesce((modes ->> p_mode)::int, 0) <= 1 then modes - p_mode
                     else modes || jsonb_build_object(p_mode, (modes ->> p_mode)::int - 1) end
     where user_id = p_user and day = p_day;
$$;
revoke all on function public.ai_month_cost(), public.ai_usage_start(uuid, text, int, int, numeric),
    public.ai_usage_end(uuid, date, text, bigint, bigint, numeric, boolean) from public, anon, authenticated;
grant execute on function public.ai_month_cost(), public.ai_usage_start(uuid, text, int, int, numeric),
    public.ai_usage_end(uuid, date, text, bigint, bigint, numeric, boolean) to service_role;

-- konyviras ('book') sort csak a szerver nyithat es modosithat; a bongeszo a tobbi keres naplojat irja
drop policy if exists ai_requests_insert on public.ai_requests;
create policy ai_requests_insert on public.ai_requests for insert with check (user_id = auth.uid() and kind <> 'book');
drop policy if exists ai_requests_update on public.ai_requests;
create policy ai_requests_update on public.ai_requests for update
    using ((user_id = auth.uid() or public.is_admin()) and kind <> 'book') with check ((user_id = auth.uid() or public.is_admin()) and kind <> 'book');

-- ---------- heti jelentes: csak annak megy, aki maga kerte ----------
-- confirmed_at: a cimzett a neki kuldott levelben elfogadta
do $$
begin
    if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'report_contacts' and column_name = 'confirmed_at') then
        alter table public.report_contacts add column confirmed_at timestamptz;
        update public.report_contacts set confirmed_at = last_sent_at where active;    -- aki mar kapja, annak nem kell ujra elfogadnia
    end if;
end $$;

-- cimenkent egy sor (a cim lenyomataval): mikor kapott felkero levelet, es kert-e, hogy soha tobbet ne irjunk neki.
-- Csak a weekly-report fuggveny latja; a cimzett torlese es ujra felvetele ezt nem nullazza.
create table if not exists public.report_addresses (
    email_hash text primary key,
    invited_at timestamptz,
    invited_by uuid,
    blocked_at timestamptz
);
create index if not exists report_addresses_invited on public.report_addresses (invited_at);
alter table public.report_addresses enable row level security;
revoke all on public.report_addresses from public, anon, authenticated;
grant all on public.report_addresses to service_role;
grant all on public.report_contacts to service_role;

-- a leiratkozo jelszot (unsub_token) a bongeszo nem latja; cimzettet felvehet, torolhet es szuneteltethet; az elfogadast es a kuldes idejet csak a szerver irja
revoke all on public.report_contacts from public, anon, authenticated;
grant delete, select (id, student_id, email, name, relation, active, created_by, created_at, last_sent_at, confirmed_at) on public.report_contacts to authenticated;
grant insert (student_id, email, name, relation, active, created_by), update (name, relation, active) on public.report_contacts to authenticated;

create or replace function public.report_contacts_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    new.name := left(new.name, 80); new.relation := left(new.relation, 20);
    if tg_op = 'INSERT' then
        new.email := lower(new.email); new.created_by := auth.uid();
        perform pg_advisory_xact_lock(hashtext('report:' || new.student_id::text));
        if (select count(*) from public.report_contacts where student_id = new.student_id) >= 4 then
            raise exception 'Egy diákhoz legfeljebb 4 címzett tartozhat.';
        end if;
    end if;
    return new;
end $$;
revoke all on function public.report_contacts_limit() from public, anon, authenticated;
drop trigger if exists report_contacts_limit on public.report_contacts;
create trigger report_contacts_limit before insert or update on public.report_contacts for each row execute function public.report_contacts_limit();

-- egy felkero level engedelye: egy cimre 30 naponta egy, egy felhasznalotol napi 3, osszesen napi 60. Igaz = mehet, es fel is jegyezte.
create or replace function public.report_invite(p_hash text, p_user uuid) returns boolean
language plpgsql security definer set search_path = public as $$
begin
    perform pg_advisory_xact_lock(hashtext('report_invite'));
    if exists (select 1 from public.report_addresses where email_hash = p_hash and (blocked_at is not null or invited_at > now() - interval '30 days'))
       or (select count(*) from public.report_addresses where invited_by = p_user and invited_at > now() - interval '1 day') >= 3
       or (select count(*) from public.report_addresses where invited_at > now() - interval '1 day') >= 60 then return false; end if;
    insert into public.report_addresses (email_hash, invited_at, invited_by) values (p_hash, now(), p_user)
        on conflict (email_hash) do update set invited_at = now(), invited_by = p_user;
    return true;
end $$;
revoke all on function public.report_invite(text, uuid) from public, anon, authenticated;
grant execute on function public.report_invite(text, uuid) to service_role;
notify pgrst, 'reload schema';
