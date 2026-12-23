-- LinguaPort: napi emlekezteto a telefonra (web push). Az SQL Editorban egyben lefuttatni (ujra futtathato).
-- A tanulo keszulekenkent kapcsolja be, o valaszt idopontot. A kuldest az "emlekezteto" edge fuggveny vegzi,
-- amelyet a lenti idozito hiv 5 percenkent. Kezzel felveendo titok nincs: az idozito jelszava itt, az ertesitesek
-- alairo kulcsa a fuggveny elso futasakor keletkezik, es csak a szerver (service_role) olvashatja.

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- ---------- tablak ----------
create table if not exists public.reminder_config (
    id boolean primary key default true check (id),
    cron_secret text not null default (gen_random_uuid()::text || gen_random_uuid()::text),
    public_key text,
    private_key jsonb
);
insert into public.reminder_config (id) values (true) on conflict do nothing;
alter table public.reminder_config enable row level security;   -- nincs szabaly: a bongeszobol senki nem latja
revoke all on public.reminder_config from public, anon, authenticated;
grant select, update on public.reminder_config to service_role;

-- egy sor = egy keszulek (bongeszo), amelyen be van kapcsolva az emlekezteto
create table if not exists public.reminders (
    endpoint text primary key check (endpoint like 'https://%' and length(endpoint) < 1000),
    user_id uuid not null references public.profiles(id) on delete cascade,
    p256dh text not null check (length(p256dh) < 200),
    auth text not null check (length(auth) < 100),
    name text not null default '',
    at_time time not null default '18:00',
    tz text not null default 'Europe/Budapest',
    last_sent date,                      -- a tanulo helyi napja, amikor utoljara sorra kerult
    last_test timestamptz,
    created_at timestamptz not null default now()
);
create index if not exists reminders_user_idx on public.reminders(user_id);
alter table public.reminders enable row level security;
drop policy if exists reminders_select on public.reminders;
create policy reminders_select on public.reminders for select using (user_id = auth.uid());
drop policy if exists reminders_delete on public.reminders;
create policy reminders_delete on public.reminders for delete using (user_id = auth.uid());
revoke all on public.reminders from public, anon, authenticated;
grant select, delete on public.reminders to authenticated;       -- menteni csak a reminder_save-en at lehet
grant select, update, delete on public.reminders to service_role;

-- ---------- a bongeszo hivja ----------
-- nyilvanos kulcs a feliratkozashoz (ures, amig a fuggveny nincs telepitve)
create or replace function public.reminder_key() returns text
language sql stable security definer set search_path = public as $$
    select public_key from public.reminder_config
$$;

-- bekapcsolas / idopont modositasa ezen a keszuleken
create or replace function public.reminder_save(p_endpoint text, p_p256dh text, p_auth text, p_at time, p_tz text, p_name text)
returns void language plpgsql security definer set search_path = public as $$
declare
    v_tz text := 'Europe/Budapest';
    v_now timestamp;
    v_skip date;
begin
    if auth.uid() is null then raise exception 'Nincs bejelentkezve'; end if;
    if exists (select 1 from pg_timezone_names where name = p_tz) then v_tz := p_tz; end if;
    v_now := now() at time zone v_tz;
    -- ha a mai idopont mar elmult, holnap jon az elso
    v_skip := case when p_at <= v_now::time then v_now::date end;
    insert into public.reminders as r (endpoint, user_id, p256dh, auth, name, at_time, tz, last_sent)
    values (p_endpoint, auth.uid(), p_p256dh, p_auth, left(coalesce(p_name, ''), 40), p_at, v_tz, v_skip)
    on conflict (endpoint) do update set
        user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth, name = excluded.name,
        at_time = excluded.at_time, tz = excluded.tz,
        last_sent = case when r.at_time = excluded.at_time and r.tz = excluded.tz and r.user_id = excluded.user_id
                         then r.last_sent else excluded.last_sent end;
    -- legfeljebb 10 keszulek egy fiokhoz
    delete from public.reminders where endpoint in (
        select endpoint from public.reminders where user_id = auth.uid() and endpoint <> p_endpoint
        order by created_at desc offset 9);
end $$;

-- ---------- a szerverfuggveny hivja ----------
-- kinek jott el az ideje (a tanulo sajat idozonajaban, legfeljebb 2 ora kesessel)
create or replace function public.reminders_due() returns setof public.reminders
language sql stable security definer set search_path = public as $$
    select r.* from public.reminders r, lateral (select now() at time zone r.tz as t) l
    where l.t::time >= r.at_time and l.t < l.t::date + r.at_time + interval '2 hours'
      and r.last_sent is distinct from l.t::date
$$;

-- kiveszi az esedekeseket (egyszerre be is jeloli, igy senki nem kap ketszer), es ad hozza adatokat a szoveghez.
-- Aki aznap mar gyakorolt, azt kihagyja.
create or replace function public.reminders_claim(p_limit int default 200)
returns table (endpoint text, p256dh text, auth text, name text, today text, due int, streak int, goal jsonb)
language sql volatile security definer set search_path = public as $$
    with c as (
        update public.reminders r set last_sent = (now() at time zone r.tz)::date
        where r.endpoint in (select d.endpoint from public.reminders_due() d limit p_limit)
          and r.last_sent is distinct from (now() at time zone r.tz)::date
        returning r.*
    )
    select c.endpoint, c.p256dh, c.auth, c.name, c.last_sent::text,
        (select count(*)::int from public.glossary g where g.user_id = c.user_id and g.due_at <= now()),
        (select count(*)::int from (
            select substr(p.module_id, 5) as day, row_number() over (order by p.module_id desc)::int as n
            from public.progress p
            where p.user_id = c.user_id and p.module_id like 'day:%' and p.score >= 10
              and p.module_id < 'day:' || c.last_sent::text) s
         where s.day = (c.last_sent - s.n)::text),
        (select u.raw_user_meta_data->'lp_goal' from auth.users u where u.id = c.user_id)
    from c
    where not exists (select 1 from public.progress p
        where p.user_id = c.user_id and p.module_id = 'day:' || c.last_sent::text and p.score >= 10)
$$;

revoke all on function public.reminder_key(), public.reminder_save(text, text, text, time, text, text),
    public.reminders_due(), public.reminders_claim(int) from public, anon, authenticated;
grant execute on function public.reminder_key(), public.reminder_save(text, text, text, time, text, text) to authenticated;
grant execute on function public.reminders_due(), public.reminders_claim(int) to service_role;

-- ---------- idozito: 5 percenkent, de a fuggvenyt csak akkor hivja, ha van kinek szolni ----------
select cron.schedule('linguaport-emlekezteto', '*/5 * * * *', $job$
    select net.http_post(
        url := 'https://xfayrqswpipipcfwearn.supabase.co/functions/v1/emlekezteto',
        headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', c.cron_secret),
        body := '{}'::jsonb,
        timeout_milliseconds := 30000)
    from public.reminder_config c
    where c.public_key is null or exists (select 1 from public.reminders_due())
$job$);
