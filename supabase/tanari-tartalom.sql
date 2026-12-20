-- LinguaPort: tanári tartalomszerkesztő. Az SQL Editorban egyben lefuttatni (újrafuttatható).
-- A bank.sql után kell (a content_items táblát az hozza létre). A schema.sql végén is benne van.
-- Új típusok a közös bankban: 'words' (szólista), 'grammar' (nyelvtani feladatsor), 'reel' (rövid videó).
alter table public.content_items drop constraint if exists content_items_kind_check;
alter table public.content_items add constraint content_items_kind_check
    check (kind in ('reading', 'letter', 'exam_part', 'book', 'words', 'grammar', 'reel'));
alter table public.content_items add column if not exists updated_at timestamptz;

-- igaz, ha az admin a Beállításokban bekapcsolta, hogy a tanárok anyaga jóváhagyás nélkül megjelenjen
create or replace function public.teacher_autoapprove() returns boolean
language sql stable security definer set search_path = public as $$
    select public.my_role() = 'teacher'
        and coalesce((select (data->'content'->>'teacher_autoapprove')::boolean from public.app_settings where id = 1), false)
$$;
grant execute on function public.teacher_autoapprove() to authenticated;

-- uj tetel: a sajat neved alatt; jovahagyottkent csak az admin (vagy a tanar, ha az admin engedi)
drop policy if exists content_insert on public.content_items;
create policy content_insert on public.content_items for insert
    with check (created_by = auth.uid() and (status = 'pending' or public.is_admin() or public.teacher_autoapprove()));
-- a keszito barmikor szerkesztheti a sajat tetelet; szerkesztes utan ujra jovahagyasra var (kiveve admin / automatikus)
drop policy if exists content_update_own on public.content_items;
create policy content_update_own on public.content_items for update
    using (created_by = auth.uid())
    with check (created_by = auth.uid() and (status = 'pending' or public.teacher_autoapprove()));
-- a keszito a sajat teteleit torolheti, az admin barmit
drop policy if exists content_delete on public.content_items;
create policy content_delete on public.content_items for delete using (public.is_admin() or created_by = auth.uid());
