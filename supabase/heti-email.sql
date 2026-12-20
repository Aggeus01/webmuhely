-- LinguaPort: heti haladas e-mailben szulonek / tanarnak. Az SQL Editorban egyben lefuttatni (ujra futtathato).
-- A diak (vagy a tanara, az admin) felvehet e-mail cimeket, ahova a heti osszefoglalo megy.
-- A kuldest a "weekly-report" edge fuggveny vegzi (Brevo ingyenes e-mail API-val).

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
grant select, insert, update, delete on public.report_contacts to authenticated;
