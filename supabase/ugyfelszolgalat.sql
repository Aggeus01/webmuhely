-- Londinium: ugyfelszolgalat. Az SQL Editorban egyben lefuttatni (ujrafuttathato).
-- Elotte kell: kapcsolat.sql, forum.sql.
--
-- Mi tortenik, ha valaki ir a Kapcsolat oldalon vagy a forumban:
--   1. az irasa bekerul a support_events sorba, es az "ugyfelszolgalat" edge fuggveny azonnal elindul (support_kick);
--   2. ha van ra kesz megoldas, az AI valaszol, kulonben a keres emberre var;
--   3. a bekuldo visszaigazolo levelet kap, a kezelok pedig ertesitest.
-- Kezelo: minden admin, es akit az admin a support_agents tablaba felvesz. A nem admin kezelo a bekuldo e-mail cimet nem latja.
-- Ha a fuggveny vagy a levelkuldes nincs beallitva, az irasok akkor is rendben bekerulnek.

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- ---------- tablak ----------
create table if not exists public.support_config (
    id boolean primary key default true check (id),
    cron_secret text not null default (gen_random_uuid()::text || gen_random_uuid()::text),
    last_run timestamptz,                 -- mikor futott utoljara a fuggveny (null: meg nincs telepitve)
    mail_ready boolean not null default false,
    mail_error text                       -- az utolso levelkuldesi hiba; sikeres kuldeskor torlodik
);
insert into public.support_config (id) values (true) on conflict do nothing;

create table if not exists public.support_agents (
    user_id uuid primary key references public.profiles(id) on delete cascade,
    created_at timestamptz not null default now()
);

-- valaszolhat-e a belepett felhasznalo a beerkezett keresekre
create or replace function public.is_support() returns boolean
language sql stable security definer set search_path = public as $$
    select public.is_admin() or exists (select 1 from public.support_agents where user_id = auth.uid())
$$;

-- a keresek (feedback) allapota: 'új' = emberre var, 'megválaszolva' = az AI vagy egy kezelo valaszolt, 'kész' = lezarva
alter table public.feedback drop constraint if exists feedback_status_check;
alter table public.feedback add constraint feedback_status_check check (status in ('új', 'megválaszolva', 'kész'));
-- mit tett az AI: 'nincs' = nem latta, 'keres' = most nezi, 'megoldotta', 'továbbadta' = embernek hagyta
alter table public.feedback add column if not exists ai_state text not null default 'nincs';
alter table public.feedback drop constraint if exists feedback_ai_state_check;
alter table public.feedback add constraint feedback_ai_state_check check (ai_state in ('nincs', 'keres', 'megoldotta', 'továbbadta'));
-- a fiok torlesevel a keresei is torlodnek
alter table public.feedback drop constraint if exists feedback_user_id_fkey;
alter table public.feedback add constraint feedback_user_id_fkey foreign key (user_id) references public.profiles(id) on delete cascade;

-- a kereshez tartozo beszelgetes (az elso uzenet a feedback.message)
create table if not exists public.feedback_messages (
    id uuid primary key default gen_random_uuid(),
    feedback_id uuid not null references public.feedback(id) on delete cascade,
    user_id uuid references public.profiles(id) on delete set null,
    who text not null check (who in ('ai', 'staff', 'user')),
    body text not null check (length(body) between 1 and 4000),
    link text,                            -- az oldal egy helye, pl. '#/profile'
    created_at timestamptz not null default now()
);
create index if not exists feedback_messages_idx on public.feedback_messages (feedback_id, created_at);

-- a kezelok altal jovahagyott kerdes-valasz parok, amelyeket az AI legkozelebb hasznalhat
create table if not exists public.support_kb (
    id uuid primary key default gen_random_uuid(),
    question text not null check (length(question) between 3 and 200),
    answer text not null check (length(answer) between 1 and 4000),
    created_at timestamptz not null default now()
);

-- feldolgozasra varo esemenyek. steps: mi keszult mar el, hogy ujraprobalaskor senki ne kapjon ketszer levelet
create table if not exists public.support_events (
    id bigserial primary key,
    kind text not null check (kind in ('ticket', 'user_msg', 'staff_msg', 'topic', 'reply')),
    ref uuid not null,
    steps jsonb not null default '{}'::jsonb,
    tries int not null default 0,
    next_at timestamptz not null default now(),
    done_at timestamptz,
    error text,
    created_at timestamptz not null default now()
);
create index if not exists support_events_open on public.support_events (next_at) where done_at is null;

-- kinek, mirol ment level (a napi keret es a forum-ertesitesek osszevonasa miatt)
create table if not exists public.support_mails (
    id bigserial primary key,
    user_id uuid not null references public.profiles(id) on delete cascade,
    kind text not null,
    ref uuid,
    sent_at timestamptz not null default now()
);
create index if not exists support_mails_idx on public.support_mails (user_id, ref, sent_at);

-- aki nem ker levelet a forumtemaira erkezo valaszokrol
create table if not exists public.support_mail_off (
    user_id uuid primary key references public.profiles(id) on delete cascade
);

-- ---------- jogok ----------
alter table public.support_config enable row level security;
alter table public.support_agents enable row level security;
alter table public.feedback_messages enable row level security;
alter table public.support_kb enable row level security;
alter table public.support_events enable row level security;
alter table public.support_mails enable row level security;
alter table public.support_mail_off enable row level security;
revoke all on public.support_config, public.support_agents, public.feedback_messages, public.support_kb, public.support_events,
    public.support_mails, public.support_mail_off from public, anon, authenticated;
grant all on public.support_config, public.support_agents, public.feedback_messages, public.support_kb, public.support_events,
    public.support_mails, public.support_mail_off to service_role;
grant usage, select on sequence public.support_events_id_seq, public.support_mails_id_seq to service_role;

-- a beszelgetest a kerdezo es a kezelok olvashatjak; irni csak a support_reply fuggvennyel lehet
grant select (id, feedback_id, who, body, link, created_at) on public.feedback_messages to authenticated;
drop policy if exists feedback_messages_select on public.feedback_messages;
create policy feedback_messages_select on public.feedback_messages for select
    using (exists (select 1 from public.feedback f where f.id = feedback_id and (f.user_id = auth.uid() or public.is_support())));

drop policy if exists feedback_select on public.feedback;
create policy feedback_select on public.feedback for select using (user_id = auth.uid() or public.is_support());
drop policy if exists feedback_update on public.feedback;
create policy feedback_update on public.feedback for update using (public.is_support()) with check (public.is_support());
revoke update on public.feedback from authenticated;
grant update (status) on public.feedback to authenticated;      -- az uzenet szovegen utolag senki nem valtoztat

-- ---------- csatolmanyok: kep, PDF, Word- vagy szovegfajl egy kereshez vagy a hozza irt uzenethez ----------
-- Zart tarhely. Mindenki a sajat mappajaba (<felhasznalo>/<veletlen nev>) tolt fel; megnyitni csak a kerdezo es a kezelok tudjak.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bejelentes', 'bejelentes', false, 10485760, array['image/jpeg', 'application/pdf', 'text/plain', 'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- [{ path, name, type, size }]
alter table public.feedback add column if not exists files jsonb not null default '[]'::jsonb;
alter table public.feedback_messages add column if not exists files jsonb not null default '[]'::jsonb;
create index if not exists feedback_files on public.feedback using gin (files jsonb_path_ops);
create index if not exists feedback_messages_files on public.feedback_messages using gin (files jsonb_path_ops);
grant select (files) on public.feedback_messages to authenticated;

-- csak a sajat, valoban feltoltott fajl csatolhato; a tipus es a meret a tarhelyrol jon, nem a bekuldotol
create or replace function public.support_files(p_files jsonb, p_user uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare n int; r jsonb;
begin
    if p_files is null or p_files = '[]'::jsonb then return '[]'::jsonb; end if;
    if jsonb_typeof(p_files) <> 'array' then raise exception 'Hibás csatolmány.'; end if;
    n := jsonb_array_length(p_files);
    if n > 5 then raise exception 'Egyszerre legfeljebb 5 fájlt csatolhatsz.'; end if;
    select jsonb_agg(jsonb_build_object('path', o.name, 'name', left(coalesce(nullif(btrim(x.f->>'name'), ''), 'fájl'), 120),
            'type', coalesce(o.metadata->>'mimetype', ''), 'size', coalesce((o.metadata->>'size')::bigint, 0)) order by x.i) into r
        from jsonb_array_elements(p_files) with ordinality x(f, i)
        join storage.objects o on o.bucket_id = 'bejelentes' and o.name = x.f->>'path' and split_part(o.name, '/', 1) = p_user::text;
    if coalesce(jsonb_array_length(r), 0) <> n then raise exception 'A csatolmány feltöltése nem sikerült. Vedd ki, és csatold újra.'; end if;
    return r;
end $$;

create or replace function public.support_can_upload(p_name text) returns boolean
language sql stable security definer set search_path = public as $$
    select auth.uid() is not null and split_part(p_name, '/', 1) = auth.uid()::text and (public.is_support() or
        (select count(*) from storage.objects where bucket_id = 'bejelentes' and name like auth.uid()::text || '/%' and created_at > now() - interval '1 day') < 40)
$$;
create or replace function public.support_can_open(p_name text) returns boolean
language sql stable security definer set search_path = public as $$
    select auth.uid() is not null and (split_part(p_name, '/', 1) = auth.uid()::text or public.is_support() or exists (
        select 1 from public.feedback_messages m join public.feedback f on f.id = m.feedback_id
        where f.user_id = auth.uid() and m.files @> jsonb_build_array(jsonb_build_object('path', p_name))))
$$;
drop policy if exists bejelentes_feltolt on storage.objects;
create policy bejelentes_feltolt on storage.objects for insert to authenticated with check (bucket_id = 'bejelentes' and public.support_can_upload(name));
drop policy if exists bejelentes_olvas on storage.objects;
create policy bejelentes_olvas on storage.objects for select to authenticated using (bucket_id = 'bejelentes' and public.support_can_open(name));

-- amihez mar nem tartozik keres (torolt fiok, felbehagyott kuldes): az "ugyfelszolgalat" fuggveny torli
create or replace function public.support_lost_files() returns setof text
language sql stable security definer set search_path = public as $$
    select o.name from storage.objects o where o.bucket_id = 'bejelentes' and o.created_at < now() - interval '1 day'
        and not exists (select 1 from public.feedback f where f.files @> jsonb_build_array(jsonb_build_object('path', o.name)))
        and not exists (select 1 from public.feedback_messages m where m.files @> jsonb_build_array(jsonb_build_object('path', o.name)))
    limit 100
$$;
revoke all on function public.support_files(jsonb, uuid), public.support_can_upload(text), public.support_can_open(text), public.support_lost_files() from public, anon, authenticated;
grant execute on function public.support_can_upload(text), public.support_can_open(text) to authenticated;
grant execute on function public.support_lost_files() to service_role;

-- ---------- a fuggveny inditasa ----------
create or replace function public.support_kick() returns void
language plpgsql security definer set search_path = public as $$
begin
    perform net.http_post(
        url := 'https://xfayrqswpipipcfwearn.supabase.co/functions/v1/ugyfelszolgalat',
        headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', c.cron_secret),
        body := '{}'::jsonb,
        timeout_milliseconds := 10000)
    from public.support_config c;
exception when others then null;           -- az iras akkor is menjen at, ha a hivas nem sikerul; az idozito potolja
end $$;

create or replace function public.support_event() returns trigger
language plpgsql security definer set search_path = public as $$
declare k text := tg_argv[0];
begin
    if k = 'message' then
        if new.who = 'ai' then return new; end if;
        k := new.who || '_msg';
    elsif k = 'reply' then
        if new.ai then return new; end if;      -- kulon sorban, mert "ai" oszlop csak a forumvalaszokon van
    end if;
    insert into public.support_events (kind, ref) values (k, new.id);
    perform public.support_kick();
    return new;
end $$;

-- uj keres: a szerver allitja be az allapotat, es naponta legfeljebb 10 johet egy tanulotol
create or replace function public.feedback_before() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    if not public.is_admin() and (select count(*) from public.feedback where user_id = new.user_id and created_at > now() - interval '1 day') >= 10 then
        raise exception 'Ma már 10 üzenetet küldtél. A korábbi üzeneteidhez továbbra is írhatsz, újat holnap küldhetsz.';
    end if;
    new.status := 'új'; new.created_at := now();
    new.files := public.support_files(new.files, new.user_id);
    new.ai_state := case when exists (select 1 from public.support_config where last_run is not null) then 'keres' else 'nincs' end;
    return new;
end $$;

drop trigger if exists feedback_before on public.feedback;
create trigger feedback_before before insert on public.feedback for each row execute function public.feedback_before();
drop trigger if exists support_ticket on public.feedback;
create trigger support_ticket after insert on public.feedback for each row execute function public.support_event('ticket');
drop trigger if exists support_message on public.feedback_messages;
create trigger support_message after insert on public.feedback_messages for each row execute function public.support_event('message');
drop trigger if exists support_topic on public.forum_topics;
create trigger support_topic after insert on public.forum_topics for each row execute function public.support_event('topic');
drop trigger if exists support_reply on public.forum_replies;
create trigger support_reply after insert on public.forum_replies for each row execute function public.support_event('reply');

-- ---------- azonosito: minden keres es forumtema kap egy sorszamot, az oldalon es a levelekben LON-1001 alakban latszik ----------
create sequence if not exists public.support_ticket_seq start 1001;
revoke all on sequence public.support_ticket_seq from public, anon, authenticated;
alter table public.feedback add column if not exists ticket_no bigint;
alter table public.forum_topics add column if not exists ticket_no bigint;

-- a szamot mindig a szerver adja, a bekuldott ertek nem szamit
create or replace function public.support_ticket_no() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    new.ticket_no := nextval('public.support_ticket_seq');
    return new;
end $$;
revoke all on function public.support_ticket_no() from public, anon, authenticated;
drop trigger if exists support_ticket_no on public.feedback;
create trigger support_ticket_no before insert on public.feedback for each row execute function public.support_ticket_no();
drop trigger if exists support_ticket_no on public.forum_topics;
create trigger support_ticket_no before insert on public.forum_topics for each row execute function public.support_ticket_no();

-- a korabbiak is kapnak, erkezesi sorrendben
do $$
declare r record;
begin
    for r in select id, created_at, true as fb from public.feedback where ticket_no is null
             union all select id, created_at, false from public.forum_topics where ticket_no is null order by created_at loop
        if r.fb then update public.feedback set ticket_no = nextval('public.support_ticket_seq') where id = r.id;
        else update public.forum_topics set ticket_no = nextval('public.support_ticket_seq') where id = r.id; end if;
    end loop;
end $$;
create unique index if not exists feedback_ticket_no on public.feedback (ticket_no);
create unique index if not exists forum_topics_ticket_no on public.forum_topics (ticket_no);

-- ---------- amit az oldal es az app hiv ----------
-- mukodik-e az AI es a levelkuldes, kezelo-e a belepett felhasznalo, hany keres var emberre, ker-e levelet a forumrol
create or replace function public.support_state() returns jsonb
language sql stable security definer set search_path = public as $$
    select jsonb_build_object('files', true, 'ai', c.last_run is not null, 'mail', c.mail_ready, 'staff', public.is_support(),
        'mail_error', case when public.is_support() then c.mail_error end,
        'open', case when public.is_support() then (select count(*) from public.feedback where status = 'új') else 0 end,
        'forum_mail', not exists (select 1 from public.support_mail_off where user_id = auth.uid()))
    from public.support_config c where auth.uid() is not null
$$;

create or replace function public.support_forum_mail(p_on boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
    if auth.uid() is null then raise exception 'Jelentkezz be.'; end if;
    if p_on then delete from public.support_mail_off where user_id = auth.uid();
    else insert into public.support_mail_off (user_id) values (auth.uid()) on conflict do nothing; end if;
end $$;

-- a kezelok listaja: elol, ami emberre var. p_open = false: a megvalaszoltak es lezartak is
create or replace function public.support_list(p_open boolean default true) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
    if not public.is_support() then raise exception 'Ehhez nincs jogosultságod.'; end if;
    return coalesce((select jsonb_agg(jsonb_build_object('id', f.id, 'ticket_no', f.ticket_no, 'kind', f.kind, 'message', f.message, 'files', f.files, 'page', f.page, 'status', f.status,
            'ai_state', f.ai_state, 'created_at', f.created_at, 'name', coalesce(nullif(p.full_name, ''), 'Névtelen'),
            'email', case when public.is_admin() then p.email end,
            'messages', coalesce((select jsonb_agg(jsonb_build_object('who', m.who, 'body', m.body, 'files', m.files, 'link', m.link, 'created_at', m.created_at,
                    'name', case when m.who = 'staff' then (select full_name from public.profiles where id = m.user_id) end) order by m.created_at, m.id)
                from public.feedback_messages m where m.feedback_id = f.id), '[]'::jsonb)) order by (f.status = 'új') desc, f.created_at desc)
        from (select * from public.feedback where not p_open or status = 'új' order by (status = 'új') desc, created_at desc limit 100) f
        left join public.profiles p on p.id = f.user_id), '[]'::jsonb);
end $$;

-- valasz egy keresre. p_staff: kezelokent valaszol; p_learn: roviden mirol szol, ha az AI legkozelebb hasznalhatja a valaszt
drop function if exists public.support_reply(uuid, text, boolean, text);
create or replace function public.support_reply(p_id uuid, p_body text, p_staff boolean default false, p_learn text default null, p_files jsonb default '[]') returns void
language plpgsql security definer set search_path = public as $$
declare f public.feedback; b text := btrim(coalesce(p_body, ''), E' \n\r\t'); q text := btrim(coalesce(p_learn, ''));
begin
    if auth.uid() is null then raise exception 'Jelentkezz be.'; end if;
    if length(b) not between 1 and 4000 then raise exception 'Az üzenet 1–4000 karakter legyen.'; end if;
    if p_staff and not public.is_support() then raise exception 'Ehhez nincs jogosultságod.'; end if;
    select * into f from public.feedback where id = p_id and (p_staff or user_id = auth.uid()) for update;
    if f.id is null then raise exception 'Ez az üzenet már nem elérhető.'; end if;
    if not p_staff and (select count(*) from public.feedback_messages where user_id = auth.uid() and who = 'user' and created_at > now() - interval '1 day') >= 30 then
        raise exception 'Ma már sok üzenetet írtál. Holnap folytathatod.';
    end if;
    if q <> '' and p_staff and length(q) not between 3 and 200 then raise exception 'A kérdés 3–200 karakter legyen.'; end if;
    insert into public.feedback_messages (feedback_id, user_id, who, body, files)
        values (f.id, auth.uid(), case when p_staff then 'staff' else 'user' end, b, public.support_files(p_files, auth.uid()));
    update public.feedback set status = case when p_staff then 'megválaszolva' else 'új' end,
        ai_state = case when ai_state = 'keres' then 'továbbadta' else ai_state end where id = f.id;
    if p_staff and q <> '' then insert into public.support_kb (question, answer) values (q, b); end if;
end $$;

-- lezaras: a kerdezo a sajatjat ("megoldodott"), a kezelo barmelyiket; ujranyitni a kezelo tud
create or replace function public.support_close(p_id uuid, p_status text default 'kész') returns void
language plpgsql security definer set search_path = public as $$
begin
    if p_status not in ('új', 'kész') or (p_status = 'új' and not public.is_support()) then raise exception 'Ismeretlen művelet.'; end if;
    update public.feedback set status = p_status, ai_state = case when ai_state = 'keres' then 'továbbadta' else ai_state end
    where id = p_id and (user_id = auth.uid() or public.is_support());
end $$;

-- az admin kezeli, ki valaszolhat; e-mail cimmel vesz fel valakit
create or replace function public.support_agents_list() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
    if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;
    return coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'name', coalesce(nullif(p.full_name, ''), p.email), 'email', p.email, 'admin', p.role = 'admin') order by p.role = 'admin' desc, p.full_name)
        from public.profiles p where p.role = 'admin' or exists (select 1 from public.support_agents a where a.user_id = p.id)), '[]'::jsonb);
end $$;

create or replace function public.support_agent_set(p_email text, p_on boolean) returns void
language plpgsql security definer set search_path = public as $$
declare p public.profiles;
begin
    if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;
    select * into p from public.profiles where email = lower(btrim(coalesce(p_email, '')));
    if p.id is null then raise exception 'Ezzel az e-mail címmel nincs regisztrált felhasználó.'; end if;
    if p_on then insert into public.support_agents (user_id) values (p.id) on conflict do nothing;
    else delete from public.support_agents where user_id = p.id; end if;
    if to_regclass('public.activity_log') is not null then
        perform public.log_write('beallitas', case when p_on then 'Válaszadási jog megadva' else 'Válaszadási jog elvéve' end, coalesce(nullif(p.full_name, ''), p.email));
    end if;
end $$;

-- a jovahagyott valaszok listaja; p_delete: ezt elobb torli
create or replace function public.support_kb_list(p_delete uuid default null) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
    if not public.is_support() then raise exception 'Ehhez nincs jogosultságod.'; end if;
    delete from public.support_kb where id = p_delete;
    return coalesce((select jsonb_agg(jsonb_build_object('id', id, 'question', question, 'answer', answer) order by created_at desc) from public.support_kb), '[]'::jsonb);
end $$;

-- ---------- a szerverfuggveny hivja ----------
-- kiveszi az esedekes esemenyeket; ha a feldolgozas elakad, 5 perc mulva ujra sorra kerulnek (legfeljebb 5-szor)
create or replace function public.support_claim(p_limit int default 5) returns setof public.support_events
language sql volatile security definer set search_path = public as $$
    update public.support_events set done_at = now(), error = 'lejárt' where done_at is null and created_at < now() - interval '2 days';
    update public.support_events e set tries = e.tries + 1, next_at = now() + interval '5 minutes'
    where e.id in (select id from public.support_events where done_at is null and next_at <= now() and tries < 5 order by id limit p_limit for update skip locked)
    returning e.*;
$$;

-- kinek mehet level: csak megerositett cimre. p_user = null: minden kezelo
create or replace function public.support_people(p_user uuid default null) returns table (id uuid, email text, name text, forum_mail boolean)
language sql stable security definer set search_path = public as $$
    select p.id, u.email::text, coalesce(p.full_name, ''), not exists (select 1 from public.support_mail_off o where o.user_id = p.id)
    from public.profiles p join auth.users u on u.id = p.id
    where u.email_confirmed_at is not null
      and case when p_user is not null then p.id = p_user
               else p.role = 'admin' or exists (select 1 from public.support_agents a where a.user_id = p.id) end
$$;

revoke all on function public.is_support(), public.support_kick(), public.support_event(), public.feedback_before(), public.support_state(),
    public.support_forum_mail(boolean), public.support_list(boolean), public.support_reply(uuid, text, boolean, text, jsonb), public.support_close(uuid, text),
    public.support_agents_list(), public.support_agent_set(text, boolean), public.support_kb_list(uuid), public.support_claim(int),
    public.support_people(uuid) from public, anon, authenticated;
grant execute on function public.is_support(), public.support_state(), public.support_forum_mail(boolean), public.support_list(boolean),
    public.support_reply(uuid, text, boolean, text, jsonb), public.support_close(uuid, text), public.support_agents_list(),
    public.support_agent_set(text, boolean), public.support_kb_list(uuid) to authenticated;
grant execute on function public.support_claim(int), public.support_people(uuid) to service_role;

-- ---------- idozito: 2 percenkent potolja, ami elsore nem sikerult; orankent megnezi, be van-e mar allitva a levelkuldes ----------
select cron.schedule('londinium-ugyfelszolgalat', '*/2 * * * *', $job$
    select public.support_kick() from public.support_config c
    where c.last_run is null or (not c.mail_ready and c.last_run < now() - interval '1 hour') or exists (select 1 from public.support_events where done_at is null and next_at <= now() and tries < 5)
$job$);
-- naponta egyszer akkor is lefut, ha nincs uj keres: a gazdatlan csatolmanyok torlese miatt
select cron.schedule('londinium-csatolmany-takaritas', '17 3 * * *', $job$ select public.support_kick() $job$);
notify pgrst, 'reload schema';
