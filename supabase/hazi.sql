-- LinguaPort: hazi feladat (hatarido, tanari utasitas). Az SQL Editorban egyben lefuttatni (ujra futtathato).
-- A schema.sql is tartalmazza, uj projektnel eleg azt futtatni.
alter table public.assignments add column if not exists due_at timestamptz;
alter table public.assignments add column if not exists note text not null default '';

-- a tanar modosithatja a sajat diakjai hazijanak hataridejet, utasitasat
drop policy if exists assignments_update on public.assignments;
create policy assignments_update on public.assignments for update
    using (public.my_role() in ('teacher', 'admin') and public.can_see(student_id));
grant select, insert, update, delete on public.assignments to authenticated;
