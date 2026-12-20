-- LinguaPort: elo parbaj ranglistaja. Az SQL Editorban egyben lefuttatni (ujra futtathato).
-- A parbaj maga a Supabase Realtime broadcast csatornan megy, ahhoz nem kell tabla; ez csak az eredmenyeket tarolja.
create table if not exists public.duel_results (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade default auth.uid(),
    name text not null default '' check (length(name) <= 40),
    opponent text not null default '' check (length(opponent) <= 40),
    level text not null default 'B1',
    score int not null default 0 check (score between 0 and 5000),
    opp_score int not null default 0 check (opp_score between 0 and 5000),
    result text not null check (result in ('win', 'loss', 'draw')),
    created_at timestamptz not null default now()
);
create index if not exists duel_results_created on public.duel_results (created_at desc);
alter table public.duel_results enable row level security;
-- a ranglistat minden belepett felhasznalo latja (csak a becenev latszik), mindenki csak a sajat eredmenyet irhatja be
drop policy if exists duel_select on public.duel_results;
create policy duel_select on public.duel_results for select to authenticated using (true);
drop policy if exists duel_insert on public.duel_results;
create policy duel_insert on public.duel_results for insert to authenticated with check (user_id = auth.uid());
drop policy if exists duel_delete on public.duel_results;
create policy duel_delete on public.duel_results for delete using (user_id = auth.uid() or public.is_admin());
grant select, insert, delete on public.duel_results to authenticated;
grant all on public.duel_results to service_role;
