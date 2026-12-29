-- Londinium: heti bajnoksag. Az SQL Editorban egyben lefuttatni (ujrafuttathato).
-- A kerdesbankot kulon fajl tolti fel (tools/bajnoksag-bank.mjs kesziti, nem kerul a repoba).
--
-- Hogyan vedett a pontszam:
--  - a tablakat a bongeszo se olvasni, se irni nem tudja, csak a lenti fuggvenyeken at;
--  - a napi kihivasban a szerver ad kerdest, a szerver meri az idot es a szerver pontoz, a helyes valasz csak a valasz utan megy ki;
--  - a tobbi jatek eredmenyet a bongeszo kuldi, ezert ott jatekonkenti legrovidebb ido es napi keret van (cup_game_rule, GAME_CAP).
--
-- Het: hetfo 0:00-tol vasarnap ejfelig, magyar ido szerint. Heti pont = az 5 legjobb nap osszege.

create table if not exists public.cup_players (
    user_id uuid primary key references public.profiles(id) on delete cascade,
    nick text not null check (length(nick) between 3 and 20),
    avatar text not null default '🦊',
    active boolean not null default true,
    joined_at timestamptz not null default now()
);
create unique index if not exists cup_players_nick on public.cup_players (lower(nick));

create table if not exists public.cup_bank (
    id bigint generated always as identity primary key,
    key text not null unique,
    level text not null check (level in ('A1', 'A2', 'B1', 'B2', 'C1')),
    q text not null,
    hint text not null default '',
    opts jsonb not null,             -- az elso elem a helyes; a sorrendet a szerver keveri
    why text not null default ''
);
create index if not exists cup_bank_level on public.cup_bank (level);

-- napi kihivas: naponta egy, 10 kerdes. items = [{"b": bank id, "o": [sorrend]}], answers = [{"ok": true, "pts": 13}]
create table if not exists public.cup_runs (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    day date not null,
    level text not null,
    items jsonb not null,
    answers jsonb not null default '[]'::jsonb,
    shown_at timestamptz,
    pts int not null default 0,
    updated_at timestamptz not null default now(),
    unique (user_id, day)
);
create index if not exists cup_runs_day on public.cup_runs (day);

-- a tobbi jatek egy-egy kore
create table if not exists public.cup_rounds (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    game text not null,
    day date not null,
    started_at timestamptz not null default now(),
    finished_at timestamptz,
    pct int,
    pts int not null default 0
);
create index if not exists cup_rounds_day on public.cup_rounds (day, user_id);
alter table public.cup_rounds add column if not exists level text;   -- a jatekos bajnoki szintje a kor indulasakor

alter table public.cup_players enable row level security;
alter table public.cup_bank enable row level security;
alter table public.cup_runs enable row level security;
alter table public.cup_rounds enable row level security;
revoke all on public.cup_players, public.cup_bank, public.cup_runs, public.cup_rounds from public, anon, authenticated;
grant all on public.cup_players, public.cup_bank, public.cup_runs, public.cup_rounds to service_role;

-- ---------- belso segedek (a bongeszo nem hivhatja) ----------
create or replace function public.cup_today() returns date
language sql stable set search_path = public as $$ select (now() at time zone 'Europe/Budapest')::date $$;

create or replace function public.cup_week(d date) returns date
language sql immutable set search_path = public as $$ select date_trunc('week', d)::date $$;

-- jatekonkent: legfeljebb ennyi pont egy korert, es legalabb ennyi masodpercig kell tartania
create or replace function public.cup_game_rule(p_game text, out max_pts int, out min_secs int)
language sql immutable set search_path = public as $$
    select r.m, r.s from (values ('escape', 40, 120), ('wordbuild', 15, 20), ('duel', 20, 20), ('vocab', 10, 20), ('stress', 10, 20)) r(g, m, s)
    where r.g = p_game
$$;

create or replace function public.cup_uid() returns uuid
language plpgsql stable set search_path = public as $$
begin
    if auth.uid() is null then raise exception 'Jelentkezz be.'; end if;
    return auth.uid();
end $$;

create or replace function public.cup_need_player() returns uuid
language plpgsql stable security definer set search_path = public as $$
declare u uuid := public.cup_uid();
begin
    if not exists (select 1 from public.cup_players where user_id = u and active) then raise exception 'Előbb szállj be a bajnokságba.'; end if;
    return u;
end $$;

-- napi pontok (kihivas + jatekok) egy heten
create or replace function public.cup_daily_points(p_week date)
returns table (user_id uuid, day date, daily int, games int, last_at timestamptz)
language sql stable security definer set search_path = public as $$
    select x.user_id, x.day, sum(x.d)::int, sum(x.g)::int, max(x.t) from (
        select r.user_id, r.day, r.pts d, 0 g, r.updated_at t from public.cup_runs r where r.day >= p_week and r.day < p_week + 7
        union all
        select r.user_id, r.day, 0, r.pts, r.finished_at from public.cup_rounds r where r.day >= p_week and r.day < p_week + 7 and r.finished_at is not null
    ) x group by x.user_id, x.day
$$;

-- a jatekos bajnoki szintje egy heten: az elso kor rogziti, het kozben nem valtozik. Feljebb a kovetkezo hettol lehet lepni,
-- lejjebb csak negy het utan, hogy senki ne menjen konnyebb kerdesekert a kezdok koze.
create or replace function public.cup_level(p_user uuid, p_week date) returns text
language sql stable security definer set search_path = public as $$
    with played as (
        select r.day, r.level from public.cup_runs r where r.user_id = p_user
        union all
        select r.day, r.level from public.cup_rounds r where r.user_id = p_user and r.level is not null
    )
    select coalesce(
        (select x.level from played x where x.day >= p_week and x.day < p_week + 7 order by x.day limit 1),
        greatest((select p.level from public.profiles p where p.id = p_user),
                 (select max(x.level) from played x where x.day >= p_week - 28 and x.day < p_week)))
$$;

-- heti allas szintenkent: az 5 legjobb nap; azonos pontnal az all elorebb, aki elobb erte el
create or replace function public.cup_standings(p_week date)
returns table (user_id uuid, nick text, avatar text, level text, pts int, days int, place int)
language sql stable security definer set search_path = public as $$
    select s.user_id, p.nick, p.avatar, l.level,
           s.pts, s.days, (row_number() over (partition by l.level order by s.pts desc, s.last_at, s.user_id))::int
    from (select d.user_id, sum(d.t) filter (where d.rn <= 5)::int pts, count(*)::int days, max(d.last_at) last_at
          from (select x.user_id, x.daily + x.games t, x.last_at, row_number() over (partition by x.user_id order by x.daily + x.games desc) rn
                from public.cup_daily_points(p_week) x where x.daily + x.games > 0) d
          group by d.user_id) s
    join public.cup_players p on p.user_id = s.user_id and p.active
    cross join lateral (select public.cup_level(s.user_id, p_week) as level) l
$$;

-- ---------- amit az oldal hiv ----------
create or replace function public.cup_join(p_nick text, p_avatar text) returns void
language plpgsql security definer set search_path = public as $$
declare u uuid := public.cup_uid();
        n text := btrim(regexp_replace(coalesce(p_nick, ''), '\s+', ' ', 'g'));
        fn text;
begin
    if length(n) < 3 or length(n) > 20 then raise exception 'A becenév 3–20 karakter legyen.'; end if;
    if n !~ '^[A-Za-z0-9áéíóöőúüűÁÉÍÓÖŐÚÜŰ _-]+$' then raise exception 'A becenévben betű, szám, szóköz és kötőjel lehet.'; end if;
    select lower(full_name) into fn from public.profiles where id = u;
    -- a teljes nevet nem engedjuk ki a ranglistara (egyik sorrendben sem)
    if array_length(regexp_split_to_array(btrim(fn), '\s+'), 1) > 1
       and not exists (select 1 from regexp_split_to_table(btrim(fn), '\s+') w where position(w in lower(n)) = 0) then
        raise exception 'A teljes neved helyett válassz becenevet, mert a ranglistát mások is látják.';
    end if;
    if lower(n) in ('lusta leó', 'szorgos sári', 'profi pali')
       or exists (select 1 from public.cup_players where lower(nick) = lower(n) and user_id <> u) then
        raise exception 'Ez a becenév már foglalt, válassz másikat.';
    end if;
    insert into public.cup_players (user_id, nick, avatar) values (u, n, left(coalesce(nullif(p_avatar, ''), '🦊'), 8))
    on conflict (user_id) do update set nick = excluded.nick, avatar = excluded.avatar, active = true;
end $$;

create or replace function public.cup_leave() returns void
language sql security definer set search_path = public as $$
    update public.cup_players set active = false where user_id = auth.uid()
$$;

-- az admin a serto becenevet semlegesre cserelheti
create or replace function public.cup_admin_reset_nick(p_nick text) returns void
language plpgsql security definer set search_path = public as $$
begin
    if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;
    update public.cup_players set nick = 'Játékos ' || left(replace(gen_random_uuid()::text, '-', ''), 8) where lower(nick) = lower(p_nick);
end $$;

-- minden, amit a bajnoksag oldala mutat. Masok azonositoja, neve, e-mail cime nem kerul ki, csak a becenev.
create or replace function public.cup_state() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
    u uuid := public.cup_uid();
    d date := public.cup_today();
    w date := public.cup_week(d);
    pl public.cup_players;
    run public.cup_runs;
    frac numeric := extract(epoch from (now() - (w::timestamp at time zone 'Europe/Budapest'))) / 604800.0;
    board jsonb;
    counts jsonb;   -- szintenkent hanyan jatszanak a heten
begin
    select * into pl from public.cup_players where user_id = u and active;
    select * into run from public.cup_runs where user_id = u and day = d;
    select coalesce(jsonb_agg(jsonb_build_object('nick', s.nick, 'avatar', s.avatar, 'level', s.level, 'pts', s.pts, 'days', s.days, 'me', s.user_id = u, 'place', s.place) order by s.level, s.place) filter (where s.place <= 50 or s.user_id = u), '[]'::jsonb)
      into board from public.cup_standings(w) s;
    select coalesce(jsonb_object_agg(c.level, c.n), '{}'::jsonb) into counts from (select s.level, count(*) n from public.cup_standings(w) s group by s.level) c;
    return jsonb_build_object(
        'today', d, 'week', w,
        'ends_at', ((w + 7)::timestamp at time zone 'Europe/Budapest'),
        'joined', pl.user_id is not null, 'nick', pl.nick, 'avatar', pl.avatar,
        'admin', public.is_admin(),
        'by_level', true, 'level', public.cup_level(u, w), 'counts', counts,
        'daily', jsonb_build_object('answered', coalesce(jsonb_array_length(run.answers), 0), 'total', coalesce(jsonb_array_length(run.items), 10), 'pts', coalesce(run.pts, 0)),
        'days', (select coalesce(jsonb_object_agg(x.day, jsonb_build_object('daily', x.daily, 'games', x.games)), '{}'::jsonb) from public.cup_daily_points(w) x where x.user_id = u),
        'board', board,
        -- jelolt gepi iramdiktalok, akik egyenletesen gyujtenek; az oldal azon a szinten mutatja oket, ahol 8-nal kevesebben vannak.
        -- Ermet es bajnoki cimet nem kaphatnak.
        'bots', (
            select jsonb_agg(jsonb_build_object('nick', b.n, 'avatar', b.a, 'pts', floor(frac * (b.t + (hashtext(b.n || w::text) & 63)))::int, 'bot', true))
            from (values ('Lusta Leó', '🦥', 130), ('Szorgos Sári', '🐝', 330), ('Profi Pali', '🤖', 560)) b(n, a, t)),
        'prev_pts', (select s.pts from public.cup_standings(w - 7) s where s.user_id = u),
        'hall', (select coalesce(jsonb_agg(h.x order by h.wk desc), '[]'::jsonb) from (
            select g.wk, jsonb_build_object('week', g.wk, 'top', jsonb_agg(jsonb_build_object('nick', s.nick, 'avatar', s.avatar, 'level', s.level, 'pts', s.pts, 'place', s.place, 'me', s.user_id = u) order by s.level)) x
            from (select w - 7 * i as wk from generate_series(1, 8) i) g
            cross join lateral (select * from public.cup_standings(g.wk) z where z.place = 1) s   -- szintenkent egy bajnok
            group by g.wk) h)
    );
end $$;

-- a napi kihivas kovetkezo kerdese. Az elso hivas inditja a futamot. Az ora az elso kiadaskor indul,
-- igy az oldal ujratoltesevel nem lehet idot nyerni.
create or replace function public.cup_next() returns jsonb
language plpgsql security definer set search_path = public as $$
declare
    u uuid := public.cup_need_player();
    d date := public.cup_today();
    r public.cup_runs;
    lv text;
    it jsonb;
    b public.cup_bank;
    i int;
begin
    select * into r from public.cup_runs where user_id = u and day = d for update;
    if r.id is null then
        lv := public.cup_level(u, public.cup_week(d));
        insert into public.cup_runs (user_id, day, level, items)
        select u, d, lv, jsonb_agg(jsonb_build_object('b', q.id, 'o', (select jsonb_agg(k order by random()) from generate_series(0, jsonb_array_length(q.opts) - 1) k)))
        from (select c.id, c.opts from public.cup_bank c where c.level = lv
              order by exists (select 1 from public.cup_runs h, jsonb_array_elements(h.items) e where h.user_id = u and h.day > d - 30 and (e ->> 'b')::bigint = c.id), random()
              limit 10) q
        having count(*) = 10
        on conflict (user_id, day) do nothing;
        select * into r from public.cup_runs where user_id = u and day = d for update;
        if r.id is null then raise exception 'A kérdésbank még üres.'; end if;
    end if;
    i := jsonb_array_length(r.answers);
    if i >= jsonb_array_length(r.items) then return jsonb_build_object('done', true, 'pts', r.pts, 'answers', r.answers); end if;
    if r.shown_at is null then update public.cup_runs set shown_at = now() where id = r.id returning * into r; end if;
    it := r.items -> i;
    select * into b from public.cup_bank where id = (it ->> 'b')::bigint;
    return jsonb_build_object('done', false, 'i', i, 'n', jsonb_array_length(r.items), 'level', r.level, 'pts', r.pts, 'answers', r.answers,
        'q', b.q, 'hint', b.hint, 'secs', 20, 'left', greatest(0, 20 - extract(epoch from (now() - r.shown_at))),
        'opts', (select jsonb_agg(b.opts -> (o.v::int) order by o.n) from jsonb_array_elements_text(it -> 'o') with ordinality o(v, n)));
end $$;

-- valasz: p_i = hanyadik kerdes, p_choice = a mutatott sorrend szerinti index (-1 = lejart).
-- jo valasz 10 pont, gyorsasagert legfeljebb +5; 20 masodperc (+4 a lassu netre) utan 0.
create or replace function public.cup_answer(p_i int, p_choice int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
    u uuid := public.cup_need_player();
    r public.cup_runs;
    it jsonb;
    b public.cup_bank;
    t numeric;
    good int;
    ok boolean;
    p int := 0;
begin
    select * into r from public.cup_runs where user_id = u and day = public.cup_today() for update;
    if r.id is null or r.shown_at is null or p_i is distinct from jsonb_array_length(r.answers) then raise exception 'Ezt a kérdést már lezártuk.'; end if;
    it := r.items -> p_i;
    select * into b from public.cup_bank where id = (it ->> 'b')::bigint;
    t := extract(epoch from (now() - r.shown_at));
    select (o.n - 1)::int into good from jsonb_array_elements_text(it -> 'o') with ordinality o(v, n) where o.v = '0';
    ok := coalesce(p_choice = good, false) and t <= 24;
    if ok then p := 10 + greatest(0, least(5, round(5 * (1 - t / 20)))); end if;
    update public.cup_runs set answers = answers || jsonb_build_array(jsonb_build_object('ok', ok, 'pts', p)), pts = pts + p, shown_at = null, updated_at = now()
     where id = r.id returning * into r;
    return jsonb_build_object('ok', ok, 'late', t > 24, 'correct', good, 'why', b.why, 'got', p, 'pts', r.pts, 'done', jsonb_array_length(r.answers) >= jsonb_array_length(r.items));
end $$;

-- masik jatek kore: indulaskor azonosito, a vegen eredmeny. Naponta legfeljebb 60 pont johet innen.
create or replace function public.cup_round_start(p_game text) returns uuid
language plpgsql security definer set search_path = public as $$
declare u uuid := public.cup_uid(); k uuid;
begin
    if not exists (select 1 from public.cup_players where user_id = u and active) or (select max_pts from public.cup_game_rule(p_game)) is null then return null; end if;
    delete from public.cup_rounds where user_id = u and game = p_game and finished_at is null;
    insert into public.cup_rounds (user_id, game, day, level) values (u, p_game, public.cup_today(), public.cup_level(u, public.cup_week(public.cup_today()))) returning id into k;
    return k;
end $$;

create or replace function public.cup_round_finish(p_id uuid, p_pct int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
    u uuid := public.cup_need_player();
    r public.cup_rounds;
    rule record;
    used int;
    p int;
    GAME_CAP constant int := 60;
begin
    -- a jatekos sorat zaroljuk, igy ket egyszerre erkezo eredmeny sem lepheti tul a napi keretet
    perform 1 from public.cup_players where user_id = u for update;
    select * into r from public.cup_rounds where id = p_id and user_id = u and finished_at is null for update;
    if r.id is null then return jsonb_build_object('pts', 0, 'reason', 'unknown'); end if;
    select * into rule from public.cup_game_rule(r.game);
    if now() - r.started_at < make_interval(secs => rule.min_secs) or now() - r.started_at > interval '3 hours' then
        delete from public.cup_rounds where id = r.id;
        return jsonb_build_object('pts', 0, 'reason', 'time');
    end if;
    select coalesce(sum(pts), 0) into used from public.cup_rounds where user_id = u and day = public.cup_today() and finished_at is not null;
    p := least(round(rule.max_pts * greatest(0, least(100, coalesce(p_pct, 0))) / 100.0)::int, greatest(0, GAME_CAP - used));
    update public.cup_rounds set finished_at = now(), day = public.cup_today(), pct = greatest(0, least(100, coalesce(p_pct, 0))), pts = p where id = r.id;
    return jsonb_build_object('pts', p, 'today', used + p, 'cap', GAME_CAP);
end $$;

revoke all on function public.cup_today(), public.cup_week(date), public.cup_game_rule(text), public.cup_uid(), public.cup_need_player(),
    public.cup_daily_points(date), public.cup_level(uuid, date), public.cup_standings(date), public.cup_join(text, text), public.cup_leave(), public.cup_admin_reset_nick(text),
    public.cup_state(), public.cup_next(), public.cup_answer(int, int), public.cup_round_start(text), public.cup_round_finish(uuid, int)
    from public, anon, authenticated;
grant execute on function public.cup_join(text, text), public.cup_leave(), public.cup_admin_reset_nick(text), public.cup_state(),
    public.cup_next(), public.cup_answer(int, int), public.cup_round_start(text), public.cup_round_finish(uuid, int) to authenticated;
