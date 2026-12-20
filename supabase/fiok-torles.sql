-- Egyszer kell lefuttatni a Supabase SQL Editorban (ugyanez a schema.sql vegen is benne van).
-- Ezzel mukodik a Beallitasok oldalon a "Fiokom torlese" gomb.
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = public, auth as $$
begin
    if auth.uid() is null then raise exception 'Nincs bejelentkezve'; end if;
    delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
