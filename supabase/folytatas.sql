-- Londinium: ott folytatható a tanulás a telefonon, ahol a gépen abbamaradt, és fordítva (js/sync.js).
-- Az SQL Editorban egyben lefuttatni (újra futtatható). Előfeltétel: schema.sql.
-- Egy sor = egy félbehagyott vagy gyűlő dolog: a nyelvtani lecke állása, a könyv oldala, a szókártyák ismétlési ideje,
-- a félbehagyott próbavizsga, piszkozat stb. Mindenki csak a sajátját látja és írja, a tanár és az admin sem olvassa.
create table if not exists public.user_state (
    user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
    key text not null check (key like 'lp\_%' and length(key) < 160),
    value text check (octet_length(value) < 600000),      -- null: törölve (pl. beadott piszkozat)
    updated_at timestamptz not null default now(),
    primary key (user_id, key)
);
create index if not exists user_state_new on public.user_state (user_id, updated_at);

-- az időt mindig a szerver adja, a készülékek órája eltérhet
create or replace function public.user_state_time() returns trigger language plpgsql set search_path = public as $$
begin
    new.updated_at := clock_timestamp();
    return new;
end $$;
drop trigger if exists user_state_time on public.user_state;
create trigger user_state_time before insert or update on public.user_state for each row execute function public.user_state_time();

alter table public.user_state enable row level security;
drop policy if exists user_state_own on public.user_state;
create policy user_state_own on public.user_state for all using (user_id = auth.uid()) with check (user_id = auth.uid());
revoke all on public.user_state from public, anon, authenticated;
grant select, insert, update, delete on public.user_state to authenticated;
grant all on public.user_state to service_role;
