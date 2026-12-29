-- Londinium: elo parbaj ranglistaja. Az SQL Editorban egyben lefuttatni (ujra futtathato).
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
-- Ez a regi tabla mar csak olvashato: korabban a bongeszo irta bele az eredmenyt, igy hamis gyozelmet is be lehetett irni.
drop policy if exists duel_select on public.duel_results;
create policy duel_select on public.duel_results for select to authenticated using (true);
drop policy if exists duel_insert on public.duel_results;
drop policy if exists duel_delete on public.duel_results;
create policy duel_delete on public.duel_results for delete using (public.is_admin());
revoke all on public.duel_results from anon, authenticated;
grant select, delete on public.duel_results to authenticated;
grant all on public.duel_results to service_role;

-- Uj meccsek: mindket jatekos kulon bejelenti az indulast es a sajat eredmenyet, es a gyoztest a szerver mondja ki.
--  - csak az a meccs szamit, amit ket kulon fiok jatszott, es ahol a ket eredmeny nem mond ellent egymasnak;
--  - aki meccs kozben kilep, annak vereseg; az ellenfele megkapja, amit a palyan elert;
--  - ugyanazzal az ellenfellel naponta 5 meccs szamit. A bongeszo a tablat nem irhatja es nem olvashatja, torolni sem tud belole.
create table if not exists public.duel_matches (
    match_id text not null check (length(match_id) between 6 and 40),
    user_id uuid not null references public.profiles(id) on delete cascade,
    name text not null,
    level text not null check (level in ('A1', 'A2', 'B1', 'B2', 'C1')),
    started_at timestamptz not null default now(),
    finished_at timestamptz,
    score int,
    opp_score int,
    primary key (match_id, user_id)
);
create index if not exists duel_matches_started on public.duel_matches (started_at desc);
alter table public.duel_matches enable row level security;
revoke all on public.duel_matches from public, anon, authenticated;
grant all on public.duel_matches to service_role;

create or replace function public.duel_start(p_match text, p_level text, p_name text) returns boolean
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
    if u is null then raise exception 'Jelentkezz be.'; end if;
    perform pg_advisory_xact_lock(hashtext('duel' || p_match));
    -- egy meccsen ket jatekos van, es ugyanakkor indulnak
    if (select count(*) from public.duel_matches where match_id = p_match) >= 2
       or exists (select 1 from public.duel_matches where match_id = p_match and (user_id = u or started_at < now() - interval '2 minutes')) then
        return false;
    end if;
    insert into public.duel_matches (match_id, user_id, name, level)
    values (p_match, u, coalesce(nullif(left(btrim(p_name), 20), ''), 'Diák'), p_level);
    return true;
end $$;

create or replace function public.duel_finish(p_match text, p_score int, p_opp_score int) returns boolean
language plpgsql security definer set search_path = public as $$
begin
    -- 10 kerdes, kerdesenkent legfeljebb 150 pont; ennel gyorsabban nem lehet vegigerni
    if p_score is null or p_opp_score is null or p_score not between 0 and 1500 or p_opp_score not between 0 and 1500 then return false; end if;
    update public.duel_matches set finished_at = now(), score = p_score, opp_score = p_opp_score
     where match_id = p_match and user_id = auth.uid() and finished_at is null
       and started_at between now() - interval '10 minutes' and now() - interval '12 seconds';
    return found;
end $$;

-- ranglista az utolso p_days napbol: gyozelem 3 pont, dontetlen 1, es minden 1000 meccspont +1. Csak becenev megy ki, azonosito nem.
create or replace function public.duel_board(p_days int default 30) returns jsonb
language sql stable security definer set search_path = public as $$
    with pairs as (
        select a.user_id, a.name, a.started_at at, b.user_id opp, coalesce(a.score, 0) pts,
               case when a.finished_at is not null and b.finished_at is not null then
                        case when sign(a.score - a.opp_score) = -sign(b.score - b.opp_score) then
                            case sign(a.score - a.opp_score) when 1 then 'win' when -1 then 'loss' else 'draw' end end
                    when greatest(a.started_at, b.started_at) > now() - interval '10 minutes' then null   -- meg jatszanak
                    when a.finished_at is not null then case when a.score > a.opp_score then 'win' else 'draw' end
                    when b.finished_at is not null then 'loss' end result
        from public.duel_matches a join public.duel_matches b on b.match_id = a.match_id and b.user_id <> a.user_id
        where a.started_at > now() - make_interval(days => least(greatest(p_days, 1), 60))
    ), games as (
        select x.user_id, x.name, x.at, x.pts, x.result from (
            select p.*, row_number() over (partition by p.user_id, p.opp, (p.at at time zone 'Europe/Budapest')::date order by p.at) n
            from pairs p where p.result is not null) x where x.n <= 5
        union all
        select r.user_id, r.name, r.created_at, r.score, r.result from public.duel_results r
        where r.created_at > now() - make_interval(days => least(greatest(p_days, 1), 60))
    ), sums as (
        select g.user_id, (array_agg(g.name order by g.at desc))[1] as name, count(*) filter (where g.result = 'win') w,
               count(*) filter (where g.result = 'draw') d, count(*) filter (where g.result = 'loss') l, sum(g.pts) pts
        from games g group by g.user_id
    ), ranked as (
        select s.*, s.w * 3 + s.d + round(s.pts / 1000.0)::int rating from sums s
    ), placed as (
        select r.*, row_number() over (order by r.rating desc, r.pts desc, r.user_id) place from ranked r
    )
    select coalesce(jsonb_agg(jsonb_build_object('place', place, 'name', name, 'w', w, 'd', d, 'l', l, 'rating', rating, 'me', user_id = auth.uid()) order by place), '[]'::jsonb)
    from placed where auth.uid() is not null and (place <= 15 or user_id = auth.uid())
$$;

revoke all on function public.duel_start(text, text, text), public.duel_finish(text, int, int), public.duel_board(int) from public, anon, authenticated;
grant execute on function public.duel_start(text, text, text), public.duel_finish(text, int, int), public.duel_board(int) to authenticated;
notify pgrst, 'reload schema';
