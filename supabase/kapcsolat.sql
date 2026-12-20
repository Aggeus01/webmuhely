-- LinguaPort: kapcsolat, hibabejelentes. Az SQL Editorban egyben lefuttatni (ujra futtathato).
-- A schema.sql is tartalmazza, uj projektnel eleg azt futtatni.
create table if not exists public.feedback (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references public.profiles(id) on delete set null default auth.uid(),
    kind text not null default 'kérdés' check (kind in ('hiba', 'kérdés', 'kérés', 'egyéb')),
    message text not null check (length(message) between 3 and 4000),
    page text not null default '',
    status text not null default 'új' check (status in ('új', 'kész')),
    created_at timestamptz not null default now()
);
alter table public.feedback enable row level security;
-- a belepett felhasznalo bekuldhet (csak a sajat nevevel), a sajatjait latja; az admin mindet latja es lezarhatja
drop policy if exists feedback_insert on public.feedback;
create policy feedback_insert on public.feedback for insert with check (user_id = auth.uid() and status = 'új');
drop policy if exists feedback_select on public.feedback;
create policy feedback_select on public.feedback for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists feedback_update on public.feedback;
create policy feedback_update on public.feedback for update using (public.is_admin());
drop policy if exists feedback_delete on public.feedback;
create policy feedback_delete on public.feedback for delete using (public.is_admin());
grant select, insert, update, delete on public.feedback to authenticated;
grant all on public.feedback to service_role;
