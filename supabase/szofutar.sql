-- LinguaPort: a Szofutar jatek ranglistaja. Az SQL Editorban egyben lefuttatni (ujrafuttathato).
-- Elotte kell: bajnoksag.sql (a becenev es a figura onnan jon, igy egy tanulonak mindenhol ugyanaz a beceneve).
--
-- A pontszamot a bongeszo kuldi, ezert a szerver ezt ellenorzi: a jatekot a szerveren kellett elkezdeni, egy jatek
-- egyszer adhato be, es a pont nem lehet tobb, mint amennyi az eltelt ido es a jo valaszok alatt osszejohet.

create table if not exists public.run_games (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    level text not null check (level in ('A1', 'A2', 'B1', 'B2', 'C1')),
    pace text not null check (pace in ('calm', 'fast')),
    started_at timestamptz not null default now(),
    finished_at timestamptz,
    score int,
    good int,
    total int
);
create index if not exists run_games_top on public.run_games (level, pace, score desc) where finished_at is not null;
create index if not exists run_games_user on public.run_games (user_id);
alter table public.run_games enable row level security;
revoke all on public.run_games from public, anon, authenticated;
grant all on public.run_games to service_role;

create or replace function public.runs_start(p_level text, p_pace text) returns uuid
language plpgsql security definer set search_path = public as $$
declare u uuid := public.cup_uid(); k uuid;
begin
    -- a be nem fejezett futasokbol csak a legutobbi marad meg
    delete from public.run_games where user_id = u and finished_at is null;
    insert into public.run_games (user_id, level, pace) values (u, p_level, p_pace) returning id into k;
    return k;
end $$;

create or replace function public.runs_finish(p_id uuid, p_score int, p_good int, p_total int) returns boolean
language plpgsql security definer set search_path = public as $$
declare u uuid := public.cup_uid(); g public.run_games; secs numeric;
begin
    select * into g from public.run_games where id = p_id and user_id = u and finished_at is null for update;
    if g.id is null then return false; end if;
    secs := extract(epoch from (now() - g.started_at));
    if p_score is null or p_good is null or p_total is null or p_score < 0 or p_good < 0 or p_total < p_good
       or p_total > secs / 5 + 3 or p_score > 200 + secs * 25 + p_total * 520 then
        delete from public.run_games where id = g.id;
        return false;
    end if;
    update public.run_games set finished_at = now(), score = p_score, good = p_good, total = p_total where id = g.id;
    return true;
end $$;

-- a szint es a tempo ranglistaja: jatekosonkent a legjobb eredmeny; elso tiz es a sajat hely. Csak becenev megy ki, nev es azonosito nem.
create or replace function public.runs_top(p_level text, p_pace text, p_week boolean default false) returns jsonb
language sql stable security definer set search_path = public as $$
    with best as (
        select distinct on (g.user_id) g.user_id, g.score, g.finished_at
        from public.run_games g
        where g.level = p_level and g.pace = p_pace and g.finished_at is not null and g.score > 0
          and (not p_week or (g.finished_at at time zone 'Europe/Budapest')::date >= public.cup_week(public.cup_today()))
        order by g.user_id, g.score desc, g.finished_at
    ), board as (
        select b.user_id, p.nick, p.avatar, b.score, row_number() over (order by b.score desc, b.finished_at, b.user_id) as place
        from best b join public.cup_players p on p.user_id = b.user_id and p.active
    )
    select jsonb_build_object(
        'joined', exists (select 1 from public.cup_players where user_id = public.cup_uid() and active),
        'rows', coalesce((select jsonb_agg(jsonb_build_object('place', place, 'nick', nick, 'avatar', avatar, 'score', score, 'me', user_id = auth.uid()) order by place)
                          from board where place <= 10 or user_id = auth.uid()), '[]'::jsonb))
$$;

revoke all on function public.runs_start(text, text), public.runs_finish(uuid, int, int, int), public.runs_top(text, text, boolean) from public, anon, authenticated;
grant execute on function public.runs_start(text, text), public.runs_finish(uuid, int, int, int), public.runs_top(text, text, boolean) to authenticated;
