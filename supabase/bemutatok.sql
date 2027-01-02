-- Londinium oktatasi anyagok (#/decks): a tanar bemutatoi sorszam szerint. Az SQL Editorban egyben lefuttatni (ujrafuttathato).
-- Elofeltetel: csoportok.sql. A schema.sql is tartalmazza.
-- A fajlok zart tarhelyen vannak: megnyitni csak az tudja, akinek a csomagjaban benne van, feltolteni, cserelni es torolni csak
-- az admin es az a szerepkor, amelyiknek 'decks' joga van (js/rights.js).

create table if not exists public.decks (
    number int primary key check (number between 1 and 999),
    title text not null check (length(title) between 1 and 200),
    path text not null unique,                  -- a fajl neve a tarhelyen; csere utan mindig uj, igy a regi valtozat sehol nem marad meg
    updated_at timestamptz not null default now()
);

-- benne van-e a belepett felhasznalo ervenyes csomagjaban (js/packages.js: '*', 't:grammar', 'f:decks')
create or replace function public.deck_allowed() returns boolean
language sql stable security definer set search_path = public as $$
    with own as (select g.* from public.group_members m join public.access_groups g on g.id = m.group_id
        where m.user_id = auth.uid() and g.kind = 'package' and public.still_valid(m.expires_at, m.renews))
    select auth.uid() is not null and (public.has_right('decks') or exists (
        select 1 from (select * from own union all select * from public.access_groups where is_default and not exists (select 1 from own)) g
        where (g.parts is null or g.parts && '{*,t:grammar,f:decks}') and coalesce(g.legacy ->> 'decks', '') <> 'false'))
$$;
revoke all on function public.deck_allowed() from public, anon;
grant execute on function public.deck_allowed() to authenticated;

alter table public.decks enable row level security;
revoke all on public.decks from public, anon, authenticated;
grant select, insert, update, delete on public.decks to authenticated;
drop policy if exists decks_read on public.decks;
create policy decks_read on public.decks for select to authenticated using ((select public.deck_allowed()));
drop policy if exists decks_write on public.decks;
create policy decks_write on public.decks for all to authenticated using ((select public.has_right('decks'))) with check ((select public.has_right('decks')));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bemutatok', 'bemutatok', false, 41943040, array['application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/vnd.openxmlformats-officedocument.presentationml.slideshow'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists bemutatok_olvas on storage.objects;
create policy bemutatok_olvas on storage.objects for select to authenticated using (bucket_id = 'bemutatok' and (select public.deck_allowed()));
drop policy if exists bemutatok_feltolt on storage.objects;
create policy bemutatok_feltolt on storage.objects for insert to authenticated with check (bucket_id = 'bemutatok' and (select public.has_right('decks')));
drop policy if exists bemutatok_torol on storage.objects;
create policy bemutatok_torol on storage.objects for delete to authenticated using (bucket_id = 'bemutatok' and (select public.has_right('decks')));

notify pgrst, 'reload schema';
