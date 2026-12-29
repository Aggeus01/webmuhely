-- Londinium: heti haladas e-mailben szulonek / tanarnak. Az SQL Editorban egyben lefuttatni (ujra futtathato).
-- A diak (vagy a tanara, az admin) felvehet e-mail cimeket, ahova a heti osszefoglalo megy.
-- A kuldest a "weekly-report" edge fuggveny vegzi, ugyanazzal a levelezo fiokkal, mint az ugyfelszolgalat.
-- Elotte kell: ugyfelszolgalat.sql (a napi levelkeret kozos). Kezzel felveendo jelszo nincs: az idozitoe itt keletkezik.

create extension if not exists pg_cron;
create extension if not exists pg_net;

create table if not exists public.report_contacts (
    id uuid primary key default gen_random_uuid(),
    student_id uuid not null references public.profiles(id) on delete cascade,
    email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
    name text not null default '',
    relation text not null default 'szülő',
    active boolean not null default true,
    unsub_token uuid not null default gen_random_uuid(),
    created_by uuid references public.profiles(id) on delete set null,
    created_at timestamptz not null default now(),
    last_sent_at timestamptz,
    unique (student_id, email)
);

alter table public.report_contacts enable row level security;
drop policy if exists report_contacts_all on public.report_contacts;
create policy report_contacts_all on public.report_contacts for all
    using (public.can_see(student_id)) with check (public.can_see(student_id));
-- a bongeszo jogait a vedelem.sql adja meg, ezt utana kell lefuttatni

-- ---------- idozito: vasarnap este (17-21 ora UTC, nalunk 18 vagy 19 oratol) 10 percenkent, amig mindenki meg nem kapta ----------
create table if not exists public.report_config (
    id boolean primary key default true check (id),
    cron_secret text not null default (gen_random_uuid()::text || gen_random_uuid()::text)
);
insert into public.report_config (id) values (true) on conflict do nothing;
alter table public.report_config enable row level security;   -- nincs szabaly: a bongeszobol senki nem latja
revoke all on public.report_config from public, anon, authenticated;
grant select on public.report_config to service_role;

select cron.schedule('londinium-heti-jelentes', '*/10 17-20 * * 0', $job$
    select net.http_post(
        url := 'https://xfayrqswpipipcfwearn.supabase.co/functions/v1/weekly-report',
        headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', c.cron_secret),
        body := '{}'::jsonb,
        timeout_milliseconds := 10000)
    from public.report_config c
    where exists (select 1 from public.report_contacts where active and confirmed_at is not null
        and (last_sent_at is null or last_sent_at < now() - interval '20 hours'))
$job$);
notify pgrst, 'reload schema';
