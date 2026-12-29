-- Londinium: a probavizsgak helyes valaszai a szerveren (nem a bongeszoben).
-- Az SQL Editorban egyben lefuttatni (ujrafuttathato). A schema.sql is tartalmazza.
-- Utana a kulcsokat a projekt privat mappajaban levo valaszkulcsok-TITKOS.sql tolti fel (azt ne tedd a repoba!).
--
-- exam_keys:    vizsgankent a kulcs { "l1.0": {"t":"c","s":"listening","a":2,"why":"..."}, ... }
--               t = c (feleletvalasztos, a = index) | g (beiros, a = elfogadott valaszok) | p (listas, a = betu)
--               Senki nem olvashatja kozvetlenul, csak a grade_exam fuggveny.
-- exam_results: minden beadas a szerver altal szamolt pontszammal. A diak, a tanara es az admin latja,
--               irni csak a grade_exam tud (a bongeszo nem tud hamis eredmenyt beirni).
create table if not exists public.exam_keys (
    exam_id text primary key,
    keys jsonb not null,
    updated_at timestamptz not null default now()
);
alter table public.exam_keys enable row level security;
revoke all on public.exam_keys from anon, authenticated;

create table if not exists public.exam_results (
    id bigint generated always as identity primary key,
    user_id uuid not null references public.profiles(id) on delete cascade,
    exam_id text not null,
    score int not null,                         -- a kiertekelt (nem AI-s) reszek szazaleka, keszsegenkent atlagolva
    parts jsonb not null default '{}'::jsonb,   -- { "l1": {"got":4,"max":6}, ... }
    answers jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now()
);
create index if not exists exam_results_user_idx on public.exam_results(user_id, exam_id, created_at);
-- counted: ez a beadas szamit-e (vizsgankent csak az elso). seen: nem beadas volt, a diak csak a megoldast kerte le;
-- aki egyszer mar latta a megoldast, annak a kesobbi beadasa gyakorlas.
do $$
begin
    if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'exam_results' and column_name = 'counted') then
        alter table public.exam_results add column counted boolean not null default false, add column seen boolean not null default false;
        update public.exam_results r set counted = true
         where r.id = (select x.id from public.exam_results x where x.user_id = r.user_id and x.exam_id = r.exam_id order by x.created_at, x.id limit 1);
    end if;
end $$;
create unique index if not exists exam_results_first on public.exam_results(user_id, exam_id) where counted;
alter table public.exam_results enable row level security;
drop policy if exists exam_results_select on public.exam_results;
create policy exam_results_select on public.exam_results for select using (public.can_see(user_id));
revoke all on public.exam_results from anon, authenticated;
grant select on public.exam_results to authenticated;

-- ugyanaz, mint a bongeszo norm() fuggvenye (js/ui.js)
create or replace function public.lp_norm(s text) returns text
language sql immutable as $$
    select btrim(regexp_replace(regexp_replace(regexp_replace(lower(coalesce(s, '')), '[’`]', '''', 'g'), '\s+', ' ', 'g'), '[.!?]+$', ''))
$$;

-- beadas: a szerver pontoz, rogziti az eredmenyt (belepett felhasznalonal), es CSAK EKKOR adja vissza a helyes valaszokat.
-- p_record = false: csak a megoldas kell (korabban beadott vagy segitseggel irt vizsga). Az elso ilyen lekeres is nyomot hagy (seen),
-- igy a megoldast nem lehet elore megnezni, es utana szamito eredmenyt beadni.
create or replace function public.grade_exam(p_exam text, p_answers jsonb, p_record boolean default true) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
    k jsonb;
    r record;
    v text;
    ok boolean;
    pid text;
    parts jsonb := '{}'::jsonb;
    skills jsonb := '{}'::jsonb;
    total numeric := 0;
    n int := 0;
    overall int := 0;
    tries int := 0;
    u uuid := auth.uid();
    before boolean := false;
    same boolean := false;
begin
    if u is null then raise exception 'Jelentkezz be.'; end if;
    if p_answers is null or jsonb_typeof(p_answers) <> 'object' then p_answers := '{}'::jsonb; end if;
    if pg_column_size(p_answers) > 200000 then raise exception 'too_large'; end if;
    select keys into k from public.exam_keys where exam_id = p_exam;
    if k is null then raise exception 'unknown_exam'; end if;

    for r in select key, value from jsonb_each(k) loop
        pid := regexp_replace(r.key, '\.\d+$', '');
        v := p_answers ->> r.key;
        ok := case r.value ->> 't'
            when 'c' then v is not null and v = r.value ->> 'a'
            when 'p' then v is not null and v = r.value ->> 'a'
            else public.lp_norm(v) <> '' and exists (select 1 from jsonb_array_elements_text(r.value -> 'a') x where public.lp_norm(x) = public.lp_norm(v))
        end;
        parts := jsonb_set(parts, array[pid], jsonb_build_object(
            'got', coalesce((parts #>> array[pid, 'got'])::int, 0) + case when ok then 1 else 0 end,
            'max', coalesce((parts #>> array[pid, 'max'])::int, 0) + 1,
            'skill', r.value ->> 's'));
    end loop;

    -- reszenkent szazalek -> keszsegenkent atlag -> osszesen atlag (mint a bongeszo Score() fuggvenye)
    for r in select key, value from jsonb_each(parts) loop
        skills := jsonb_set(skills, array[r.value ->> 'skill'], coalesce(skills -> (r.value ->> 'skill'), '[]'::jsonb)
            || to_jsonb(round((r.value ->> 'got')::numeric * 100 / greatest(1, (r.value ->> 'max')::numeric))));
    end loop;
    for r in select value from jsonb_each(skills) loop
        total := total + round((select avg(x::numeric) from jsonb_array_elements_text(r.value) x));
        n := n + 1;
    end loop;
    if n > 0 then overall := round(total / n); end if;

    -- ket egyszerre erkezo beadasbol is csak az egyik lehet az elso
    perform pg_advisory_xact_lock(hashtext(u::text || p_exam));
    before := exists (select 1 from public.exam_results where user_id = u and exam_id = p_exam);
    -- ugyanaz a beadas ujrakuldve (pl. megszakadt a net a valasz elott): nem uj beadas
    same := p_record and exists (select 1 from public.exam_results where user_id = u and exam_id = p_exam and counted and answers = p_answers);
    if (p_record and not same) or not before then
        insert into public.exam_results (user_id, exam_id, score, parts, answers, counted, seen)
        values (u, p_exam, overall, parts, p_answers, p_record and not before, not p_record);
    end if;
    select count(*) into tries from public.exam_results where user_id = u and exam_id = p_exam and not seen;

    return jsonb_build_object(
        'keys', (select jsonb_object_agg(key, value - 't' - 's') from jsonb_each(k)),
        'parts', parts, 'score', overall, 'attempts', tries, 'recorded', p_record, 'counted', p_record and (same or not before));
end $$;
revoke all on function public.grade_exam(text, jsonb, boolean) from public, anon;
grant execute on function public.grade_exam(text, jsonb, boolean) to authenticated;
