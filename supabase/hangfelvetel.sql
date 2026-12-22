-- LinguaPort: saját hangfelvételek a nyelvtanleckék hangos magyarázatához.
-- Egy nyilvános „hang” tároló: a hangfájlokat mindenki lejátszhatja, feltölteni, cserélni és törölni csak az admin tud.
-- Az SQL Editorban egyben lefuttatni (újrafuttatható). Előfeltétel: schema.sql (is_admin).

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('hang', 'hang', true, 10485760, array['audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/aac', 'audio/x-m4a'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists hang_olvas on storage.objects;
create policy hang_olvas on storage.objects for select using (bucket_id = 'hang');

drop policy if exists hang_feltolt on storage.objects;
create policy hang_feltolt on storage.objects for insert to authenticated with check (bucket_id = 'hang' and public.is_admin());

drop policy if exists hang_csere on storage.objects;
create policy hang_csere on storage.objects for update to authenticated using (bucket_id = 'hang' and public.is_admin()) with check (bucket_id = 'hang' and public.is_admin());

drop policy if exists hang_torol on storage.objects;
create policy hang_torol on storage.objects for delete to authenticated using (bucket_id = 'hang' and public.is_admin());
