-- LinguaPort: AI-val generalt, kozos feladatbank (olvasmanyok, levelfeladatok, vizsgafeladatok).
-- Az SQL Editorban egyben lefuttatni (ujra futtathato). A schema.sql is tartalmazza.
create table if not exists public.content_items (
    id uuid primary key default gen_random_uuid(),
    kind text not null,
    level text not null check (level in ('A1', 'A2', 'B1', 'B2', 'C1')),
    topic text not null default '',
    title text not null,
    data jsonb not null,
    created_by uuid references public.profiles(id) on delete set null default auth.uid(),
    status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
    created_at timestamptz not null default now()
);
create index if not exists content_items_list on public.content_items (kind, status, level);
-- celnyelv (kesobb mas nyelvek is jonnek); most minden angol
alter table public.content_items add column if not exists lang text not null default 'en';
-- tipusok (a 'book' = AI-val irt, fejezetenkent keszulo konyv); ujrafuttathato
alter table public.content_items drop constraint if exists content_items_kind_check;
alter table public.content_items add constraint content_items_kind_check check (kind in ('reading', 'letter', 'exam_part', 'book'));
alter table public.content_items enable row level security;
-- a jovahagyottat mindenki latja, a sajatjat a keszitoje, mindet az admin
drop policy if exists content_select on public.content_items;
create policy content_select on public.content_items for select
    using (status = 'approved' or created_by = auth.uid() or public.is_admin());
-- barki (belepve) menthet uj feladatot, de csak jovahagyasra varo allapotban (az admine rogton jovahagyott lehet)
drop policy if exists content_insert on public.content_items;
create policy content_insert on public.content_items for insert
    with check (created_by = auth.uid() and (status = 'pending' or public.is_admin()));
drop policy if exists content_update on public.content_items;
create policy content_update on public.content_items for update using (public.is_admin());
-- a keszito a sajat, meg jovahagyasra varo anyagat folytathatja (pl. a konyv kovetkezo fejezete), de jovahagyni nem tudja
drop policy if exists content_update_own on public.content_items;
create policy content_update_own on public.content_items for update
    using (created_by = auth.uid() and status = 'pending')
    with check (created_by = auth.uid() and status = 'pending');
drop policy if exists content_delete on public.content_items;
create policy content_delete on public.content_items for delete using (public.is_admin() or (created_by = auth.uid() and status <> 'approved'));
grant select, insert, update, delete on public.content_items to authenticated;
grant all on public.content_items to service_role;
