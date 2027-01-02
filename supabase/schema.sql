-- Londinium adatbazis. A Supabase SQL Editorban egyben lefuttatni (ujra futtathato).
-- Jogok: mindenki a sajat adatait latja; a tanar a sajat diakjaiet; az admin mindent.

create extension if not exists pgcrypto;

-- ---------- tablak ----------
create table if not exists public.profiles (
    id uuid primary key references auth.users on delete cascade,
    email text,
    full_name text,
    role text not null default 'student' check (role in ('student', 'teacher', 'admin')),
    level text not null default 'A1' check (level in ('A1', 'A2', 'B1', 'B2', 'C1')),
    teacher_id uuid references public.profiles(id) on delete set null,
    only_assigned boolean not null default false,
    created_at timestamptz not null default now()
);

create table if not exists public.glossary (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    word text not null,
    meaning text default '',
    phonetic text default '',
    example text default '',
    source text default '',
    box int not null default 0,
    due_at timestamptz not null default now(),
    correct int not null default 0,
    wrong int not null default 0,
    remind boolean not null default false,
    created_at timestamptz not null default now(),
    unique (user_id, word)
);

create table if not exists public.mistakes (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    category text not null,
    wrong text default '',
    correct text default '',
    note text default '',
    created_at timestamptz not null default now()
);

create table if not exists public.progress (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    module_id text not null,
    score int not null default 0,
    completed_at timestamptz not null default now(),
    unique (user_id, module_id)
);

create table if not exists public.assignments (
    id uuid primary key default gen_random_uuid(),
    student_id uuid not null references public.profiles(id) on delete cascade,
    module_id text not null,
    assigned_by uuid references public.profiles(id) on delete set null,
    created_at timestamptz not null default now(),
    unique (student_id, module_id)
);

create table if not exists public.writings (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    module_id text not null,
    text text not null,
    feedback jsonb,
    created_at timestamptz not null default now()
);

-- AI hasznalat naponta (koltsegkorlat, a szerverfuggveny irja)
create table if not exists public.ai_usage (
    user_id uuid not null references public.profiles(id) on delete cascade,
    day date not null default current_date,
    calls int not null default 0,
    primary key (user_id, day)
);

create index if not exists glossary_user_idx on public.glossary(user_id);
create index if not exists mistakes_user_idx on public.mistakes(user_id);
create index if not exists progress_user_idx on public.progress(user_id);
create index if not exists assignments_student_idx on public.assignments(student_id);
create index if not exists writings_user_idx on public.writings(user_id);
create index if not exists profiles_teacher_idx on public.profiles(teacher_id);

-- ---------- seged fuggvenyek (security definer: az RLS-t nem futtatjak korbe) ----------
create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as $$
    select role from public.profiles where id = auth.uid()
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
    select coalesce((select role = 'admin' from public.profiles where id = auth.uid()), false)
$$;

-- latja-e a belepett felhasznalo ennek a usernek az adatait (sajat, sajat diak, admin)
create or replace function public.can_see(uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
    select uid = auth.uid()
        or public.is_admin()
        or exists (select 1 from public.profiles p where p.id = uid and p.teacher_id = auth.uid()
                   and public.my_role() = 'teacher')
$$;

-- ---------- uj felhasznalo -> profil. Az elso felhasznalo admin lesz ----------
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    insert into public.profiles (id, email, full_name, role)
    values (new.id, lower(new.email), coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
            case when exists (select 1 from public.profiles) then 'student' else 'admin' end);
    return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
    for each row execute function public.handle_new_user();

-- a diak nem emelheti a sajat szerepkoret, nem valthat tanart; a tanar csak szintet / "csak kiosztott"-at allit
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    if public.is_admin() then return new; end if;
    if new.role is distinct from old.role or new.email is distinct from old.email then
        raise exception 'Ehhez admin jog kell.';
    end if;
    if new.teacher_id is distinct from old.teacher_id and coalesce(current_setting('lp.claim', true), '') <> 'on' then
        raise exception 'A tanár hozzárendelést az admin vagy a claim_student végzi.';
    end if;
    -- a diak nem kapcsolhatja ki maganak a "csak kiosztott" modot, es akkor szintet sem valthat
    if old.id = auth.uid() and public.my_role() = 'student'
       and (new.only_assigned is distinct from old.only_assigned or (old.only_assigned and new.level is distinct from old.level)) then
        raise exception 'Ezt a tanárod állítja be.';
    end if;
    if old.id <> auth.uid() and (new.full_name is distinct from old.full_name) then
        raise exception 'Más nevét nem módosíthatod.';
    end if;
    return new;
end $$;

drop trigger if exists protect_profile on public.profiles;
create trigger protect_profile before update on public.profiles
    for each row execute function public.protect_profile();

-- tanar e-mail alapjan a sajat csoportjaba veszi a diakot
create or replace function public.claim_student(student_email text) returns public.profiles
language plpgsql security definer set search_path = public as $$
declare r public.profiles;
begin
    if public.my_role() not in ('teacher', 'admin') then raise exception 'Csak tanár veheti fel.'; end if;
    select * into r from public.profiles where email = lower(student_email) and role = 'student';
    if r.id is null then raise exception 'Nincs ilyen e-mail címmel regisztrált diák.'; end if;
    if r.teacher_id is not null and r.teacher_id <> auth.uid() and not public.is_admin() then
        raise exception 'Ez a diák már egy másik tanár csoportjában van.';
    end if;
    perform set_config('lp.claim', 'on', true);  -- a protect_profile trigger ezt engedi at
    update public.profiles set teacher_id = auth.uid() where id = r.id returning * into r;
    perform set_config('lp.claim', '', true);
    return r;
end $$;

-- ---------- RLS ----------
alter table public.profiles enable row level security;
alter table public.glossary enable row level security;
alter table public.mistakes enable row level security;
alter table public.progress enable row level security;
alter table public.assignments enable row level security;
alter table public.writings enable row level security;
alter table public.ai_usage enable row level security;

-- profiles: latja aki can_see; tanar a diakok listajahoz latja a tanarokat is (nev)
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select using (public.can_see(id) or role in ('teacher', 'admin'));
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update using (public.can_see(id));

-- sajat adatok: olvasas can_see, iras csak sajat
do $$
declare t text;
begin
    foreach t in array array['glossary', 'mistakes', 'progress', 'writings'] loop
        execute format('drop policy if exists %1$s_select on public.%1$s', t);
        execute format('create policy %1$s_select on public.%1$s for select using (public.can_see(user_id))', t);
        execute format('drop policy if exists %1$s_insert on public.%1$s', t);
        execute format('create policy %1$s_insert on public.%1$s for insert with check (user_id = auth.uid())', t);
        execute format('drop policy if exists %1$s_update on public.%1$s', t);
        execute format('create policy %1$s_update on public.%1$s for update using (user_id = auth.uid())', t);
        execute format('drop policy if exists %1$s_delete on public.%1$s', t);
        execute format('create policy %1$s_delete on public.%1$s for delete using (user_id = auth.uid() or public.is_admin())', t);
    end loop;
end $$;

-- kiosztas: a diak latja a sajatjat, a tanar a diakjaiet; irni a tanar (sajat diaknak) es az admin tud
drop policy if exists assignments_select on public.assignments;
create policy assignments_select on public.assignments for select using (public.can_see(student_id));
drop policy if exists assignments_insert on public.assignments;
create policy assignments_insert on public.assignments for insert
    with check (public.my_role() in ('teacher', 'admin') and public.can_see(student_id) and student_id <> auth.uid());
drop policy if exists assignments_delete on public.assignments;
create policy assignments_delete on public.assignments for delete
    using (public.my_role() in ('teacher', 'admin') and public.can_see(student_id));

drop policy if exists ai_usage_select on public.ai_usage;
create policy ai_usage_select on public.ai_usage for select using (public.can_see(user_id));

-- Jogosultsagok. Az ujabb Supabase projektekben a tablak nem kapnak automatikusan
-- jogot a bejelentkezett szerephez, ezert itt kifejezetten megadjuk. A sorokat
-- tovabbra is a fenti RLS szabalyok szurik. Kijelentkezett (anon) felhasznalo nem lat semmit.
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on
    public.profiles, public.glossary, public.mistakes, public.progress,
    public.assignments, public.writings
    to authenticated;
grant select on public.ai_usage to authenticated;
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to authenticated, service_role;
grant execute on function public.my_role(), public.is_admin(), public.can_see(uuid),
    public.claim_student(text) to authenticated;

-- Fiok torlese (a Google Play eloirja): a bejelentkezett felhasznalo a sajat fiokjat
-- torolheti. Az auth.users sor torlese minden sajat adatat torli (on delete cascade).
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = public, auth as $$
begin
    if auth.uid() is null then raise exception 'Nincs bejelentkezve'; end if;
    delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ---------- orafoglalas es tanari oradij (supabase/idopontok.sql) ----------

-- tanari oradij (Ft / 60 perc) es rovid bemutatkozas
alter table public.profiles add column if not exists hourly_rate integer check (hourly_rate is null or hourly_rate between 0 and 1000000);
alter table public.profiles add column if not exists teacher_bio text not null default '';

-- az oradijat es a bemutatkozast csak a tanar maga (vagy az admin) allithatja
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    if public.is_admin() then return new; end if;
    if new.role is distinct from old.role or new.email is distinct from old.email then
        raise exception 'Ehhez admin jog kell.';
    end if;
    if new.teacher_id is distinct from old.teacher_id and coalesce(current_setting('lp.claim', true), '') <> 'on' then
        raise exception 'A tanár hozzárendelést az admin vagy a claim_student végzi.';
    end if;
    if old.id = auth.uid() and public.my_role() = 'student'
       and (new.only_assigned is distinct from old.only_assigned or (old.only_assigned and new.level is distinct from old.level)) then
        raise exception 'Ezt a tanárod állítja be.';
    end if;
    if old.id <> auth.uid() and (new.full_name is distinct from old.full_name) then
        raise exception 'Más nevét nem módosíthatod.';
    end if;
    if (new.hourly_rate is distinct from old.hourly_rate or new.teacher_bio is distinct from old.teacher_bio)
       and (old.id <> auth.uid() or public.my_role() <> 'teacher') then
        raise exception 'Az óradíjat a tanár maga vagy az admin állítja.';
    end if;
    return new;
end $$;

-- idopontok: a tanar meghirdeti, a diak lefoglalja
create table if not exists public.slots (
    id uuid primary key default gen_random_uuid(),
    teacher_id uuid not null references public.profiles(id) on delete cascade,
    starts_at timestamptz not null,
    minutes integer not null default 60 check (minutes between 15 and 240),
    student_id uuid references public.profiles(id) on delete set null,
    booked_at timestamptz,
    price integer,
    note text not null default '',
    created_at timestamptz not null default now(),
    unique (teacher_id, starts_at)
);
create index if not exists slots_time on public.slots (teacher_id, starts_at);

alter table public.slots enable row level security;
-- kozvetlenul csak a sajat idopontjait latja / kezeli a tanar (a diak a sajat foglalasat);
-- a naptarat mindenki a slots_list fuggvenyen at latja (ott a mas diakok neve rejtve marad)
drop policy if exists slots_select on public.slots;
create policy slots_select on public.slots for select
    using (teacher_id = auth.uid() or student_id = auth.uid() or public.is_admin());
drop policy if exists slots_insert on public.slots;
create policy slots_insert on public.slots for insert
    with check ((teacher_id = auth.uid() and public.my_role() in ('teacher', 'admin')) or public.is_admin());
drop policy if exists slots_update on public.slots;
create policy slots_update on public.slots for update using (teacher_id = auth.uid() or public.is_admin());
drop policy if exists slots_delete on public.slots;
create policy slots_delete on public.slots for delete using (teacher_id = auth.uid() or public.is_admin());

-- naptar: egy tanar idopontjai (p_teacher), vagy ha az ures, a sajat foglalasaim (diakkent es tanarkent)
create or replace function public.slots_list(p_teacher uuid, p_from timestamptz, p_to timestamptz)
returns table (id uuid, teacher_id uuid, teacher_name text, starts_at timestamptz, minutes integer, booked boolean,
               mine boolean, student_id uuid, student_name text, price integer, note text)
language sql stable security definer set search_path = public as $$
    select s.id, s.teacher_id, t.full_name, s.starts_at, s.minutes, s.student_id is not null,
           coalesce(s.student_id = auth.uid(), false),
           case when s.teacher_id = auth.uid() or s.student_id = auth.uid() or public.is_admin() then s.student_id end,
           case when s.teacher_id = auth.uid() or s.student_id = auth.uid() or public.is_admin() then st.full_name end,
           coalesce(s.price, case when t.hourly_rate is null then null else round(t.hourly_rate * s.minutes / 60.0)::int end),
           case when s.teacher_id = auth.uid() or s.student_id = auth.uid() or public.is_admin() then s.note else '' end
    from public.slots s
    join public.profiles t on t.id = s.teacher_id
    left join public.profiles st on st.id = s.student_id
    where auth.uid() is not null and s.starts_at >= p_from and s.starts_at < p_to
      and case when p_teacher is null
               then s.student_id = auth.uid() or (s.teacher_id = auth.uid() and s.student_id is not null)
               else s.teacher_id = p_teacher end
    order by s.starts_at
$$;

-- foglalas: csak szabad, jovobeli idopontra; az arat a foglalaskor rogzitjuk
create or replace function public.book_slot(p_slot uuid, p_note text default '') returns public.slots
language plpgsql security definer set search_path = public as $$
declare r public.slots;
begin
    if auth.uid() is null then raise exception 'Jelentkezz be.'; end if;
    update public.slots s set student_id = auth.uid(), booked_at = now(), note = left(coalesce(p_note, ''), 500),
           price = (select case when p.hourly_rate is null then null else round(p.hourly_rate * s.minutes / 60.0)::int end
                    from public.profiles p where p.id = s.teacher_id)
     where s.id = p_slot and s.student_id is null and s.starts_at > now() and s.teacher_id <> auth.uid()
    returning * into r;
    if r.id is null then raise exception 'Ezt az időpontot már lefoglalták, vagy elmúlt.'; end if;
    return r;
end $$;

-- lemondas: a diak a sajatjat, a tanar a naptaraban levot, az admin barmelyiket (csak jovobeli)
create or replace function public.cancel_booking(p_slot uuid) returns public.slots
language plpgsql security definer set search_path = public as $$
declare r public.slots;
begin
    update public.slots s set student_id = null, booked_at = null, note = '', price = null
     where s.id = p_slot and s.starts_at > now()
       and (s.student_id = auth.uid() or s.teacher_id = auth.uid() or public.is_admin())
    returning * into r;
    if r.id is null then raise exception 'Ezt a foglalást nem tudod lemondani.'; end if;
    return r;
end $$;

grant select, insert, update, delete on public.slots to authenticated;
grant all on public.slots to service_role;
grant execute on function public.slots_list(uuid, timestamptz, timestamptz), public.book_slot(uuid, text),
    public.cancel_booking(uuid) to authenticated;

-- ---------- kapcsolat, hibabejelentes (supabase/kapcsolat.sql) ----------
create table if not exists public.feedback (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references public.profiles(id) on delete set null default auth.uid(),
    kind text not null default 'kérdés' check (kind in ('hiba', 'kérdés', 'kérés', 'egyéb')),
    message text not null check (length(message) between 3 and 4000),
    page text not null default '',
    status text not null default 'új' check (status in ('új', 'kész')),
    created_at timestamptz not null default now()
);
alter table public.feedback enable row level security;
-- a belepett felhasznalo bekuldhet (csak a sajat nevevel), a sajatjait latja; az admin mindet latja es lezarhatja
drop policy if exists feedback_insert on public.feedback;
create policy feedback_insert on public.feedback for insert with check (user_id = auth.uid() and status = 'új');
drop policy if exists feedback_select on public.feedback;
create policy feedback_select on public.feedback for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists feedback_update on public.feedback;
create policy feedback_update on public.feedback for update using (public.is_admin());
drop policy if exists feedback_delete on public.feedback;
create policy feedback_delete on public.feedback for delete using (public.is_admin());
grant select, insert, update, delete on public.feedback to authenticated;
grant all on public.feedback to service_role;

-- ---------- AI-val generalt kozos feladatbank (supabase/bank.sql) ----------
create table if not exists public.content_items (
    id uuid primary key default gen_random_uuid(),
    kind text not null,
    level text not null check (level in ('A1', 'A2', 'B1', 'B2', 'C1')),
    topic text not null default '',
    title text not null,
    data jsonb not null,
    created_by uuid references public.profiles(id) on delete set null default auth.uid(),
    status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
    created_at timestamptz not null default now()
);
create index if not exists content_items_list on public.content_items (kind, status, level);
-- celnyelv (kesobb mas nyelvek is jonnek); most minden angol
alter table public.content_items add column if not exists lang text not null default 'en';
-- tipusok (a 'book' = AI-val irt, fejezetenkent keszulo konyv); ujrafuttathato
alter table public.content_items drop constraint if exists content_items_kind_check;
alter table public.content_items add constraint content_items_kind_check check (kind in ('reading', 'letter', 'exam_part', 'book'));
alter table public.content_items enable row level security;
-- a jovahagyottat mindenki latja, a sajatjat a keszitoje, mindet az admin
drop policy if exists content_select on public.content_items;
create policy content_select on public.content_items for select
    using (status = 'approved' or created_by = auth.uid() or public.is_admin());
-- barki (belepve) menthet uj feladatot, de csak jovahagyasra varo allapotban (az admine rogton jovahagyott lehet)
drop policy if exists content_insert on public.content_items;
create policy content_insert on public.content_items for insert
    with check (created_by = auth.uid() and (status = 'pending' or public.is_admin()));
drop policy if exists content_update on public.content_items;
create policy content_update on public.content_items for update using (public.is_admin());
-- a keszito a sajat, meg jovahagyasra varo anyagat folytathatja (pl. a konyv kovetkezo fejezete), de jovahagyni nem tudja
drop policy if exists content_update_own on public.content_items;
create policy content_update_own on public.content_items for update
    using (created_by = auth.uid() and status = 'pending')
    with check (created_by = auth.uid() and status = 'pending');
drop policy if exists content_delete on public.content_items;
create policy content_delete on public.content_items for delete using (public.is_admin() or (created_by = auth.uid() and status <> 'approved'));
grant select, insert, update, delete on public.content_items to authenticated;
grant all on public.content_items to service_role;

-- ---------- hazi feladat: hatarido, utasitas (supabase/hazi.sql) ----------
alter table public.assignments add column if not exists due_at timestamptz;
alter table public.assignments add column if not exists note text not null default '';

-- a tanar modosithatja a sajat diakjai hazijanak hataridejet, utasitasat
drop policy if exists assignments_update on public.assignments;
create policy assignments_update on public.assignments for update
    using (public.my_role() in ('teacher', 'admin') and public.can_see(student_id));
grant select, insert, update, delete on public.assignments to authenticated;

-- Londinium: AI-koltseg vedelem. Az SQL Editorban egyben lefuttatni (ujrafuttathato). A schema.sql is tartalmazza.
-- ai_usage: naponta es felhasznalonkent a hivasok, tokenek, becsult koltseg (USD) es tipusonkenti darabszam.
alter table public.ai_usage add column if not exists in_tok bigint not null default 0;
alter table public.ai_usage add column if not exists out_tok bigint not null default 0;
alter table public.ai_usage add column if not exists cost_usd numeric(12, 6) not null default 0;
alter table public.ai_usage add column if not exists modes jsonb not null default '{}'::jsonb;
create index if not exists ai_usage_day on public.ai_usage (day);

-- egy AI-hivas konyvelese (csak a szerverfuggveny hivhatja, service role-lal)
create or replace function public.ai_usage_add(p_user uuid, p_mode text, p_in bigint, p_out bigint, p_cost numeric)
returns void language sql security definer set search_path = public as $$
    insert into public.ai_usage as a (user_id, day, calls, in_tok, out_tok, cost_usd, modes)
    values (p_user, current_date, 1, p_in, p_out, p_cost, jsonb_build_object(p_mode, 1))
    on conflict (user_id, day) do update set
        calls = a.calls + 1, in_tok = a.in_tok + excluded.in_tok, out_tok = a.out_tok + excluded.out_tok,
        cost_usd = a.cost_usd + excluded.cost_usd,
        modes = a.modes || jsonb_build_object(p_mode, coalesce((a.modes ->> p_mode)::int, 0) + 1);
$$;
revoke all on function public.ai_usage_add(uuid, text, bigint, bigint, numeric) from public, anon, authenticated;
grant execute on function public.ai_usage_add(uuid, text, bigint, bigint, numeric) to service_role;

-- kozos szotar-gyorsitotar: egy szo jelentese csak egyszer kerul AI-hivasba, utana mindenki innen kapja
create table if not exists public.ai_word_cache (
    word text primary key,
    data jsonb not null,
    hits int not null default 0,
    created_at timestamptz not null default now()
);
alter table public.ai_word_cache enable row level security;
grant all on public.ai_word_cache to service_role;
grant select, insert, update on public.ai_usage to service_role;

-- Oldal-beallitasok (az Admin oldalon szerkesztheto), egyetlen sor, id = 1. data:
--   ai.budget_usd: havi AI-koltsegplafon dollarban (felette csak az admin hasznalhatja az AI-t); 0 = nincs plafon
--   ai.roles: szerepkoronkent napi darabszam funkcionkent ("total" = osszes AI-keres); -1 = korlatlan
--   modules: szerepkoronkent a rejtett menupontok, pl. {"student": {"reels": false}}
create table if not exists public.app_settings (
    id int primary key default 1 check (id = 1),
    data jsonb not null,
    updated_at timestamptz not null default now()
);
insert into public.app_settings (id, data) values (1, '{
  "ai": {
    "budget_usd": 30,
    "roles": {
      "student": {"total": 60, "chat": 40, "word": 40, "check_text": 10, "exercises": 10, "check_sentence": 20, "gen_reading": 3, "gen_letter": 3, "mock_part": 3, "gen_book_plan": 1, "gen_book_chapter": 30},
      "teacher": {"total": 200, "chat": 100, "word": 100, "check_text": 40, "exercises": 30, "check_sentence": 40, "gen_reading": 15, "gen_letter": 15, "mock_part": 15, "gen_book_plan": 3, "gen_book_chapter": 80},
      "admin": {"total": -1}
    }
  },
  "modules": {}
}'::jsonb) on conflict (id) do nothing;
alter table public.app_settings enable row level security;
drop policy if exists app_settings_select on public.app_settings;
create policy app_settings_select on public.app_settings for select using (auth.uid() is not null);
drop policy if exists app_settings_update on public.app_settings;
create policy app_settings_update on public.app_settings for update using (public.is_admin()) with check (public.is_admin());
grant select, update on public.app_settings to authenticated;
grant all on public.app_settings to service_role;

-- egyeni felulbiralas felhasznalonkent: ai = AI-korlatok (mint egy szerepkore), modules = menupontok ki/be
create table if not exists public.user_settings (
    user_id uuid primary key references public.profiles(id) on delete cascade,
    ai jsonb not null default '{}'::jsonb,
    modules jsonb not null default '{}'::jsonb
);
alter table public.user_settings enable row level security;
drop policy if exists user_settings_select on public.user_settings;
create policy user_settings_select on public.user_settings for select using (public.is_admin() or user_id = auth.uid());
drop policy if exists user_settings_write on public.user_settings;
create policy user_settings_write on public.user_settings for all using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.user_settings to authenticated;
grant all on public.user_settings to service_role;

create table if not exists public.report_contacts (
    id uuid primary key default gen_random_uuid(),
    student_id uuid not null references public.profiles(id) on delete cascade,
    email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
    name text not null default '',
    relation text not null default 'szülő',
    active boolean not null default true,
    unsub_token uuid not null default gen_random_uuid(),
    created_by uuid references public.profiles(id) on delete set null,
    created_at timestamptz not null default now(),
    last_sent_at timestamptz,
    unique (student_id, email)
);

alter table public.report_contacts enable row level security;
drop policy if exists report_contacts_all on public.report_contacts;
create policy report_contacts_all on public.report_contacts for all
    using (public.can_see(student_id)) with check (public.can_see(student_id));
grant select, insert, update, delete on public.report_contacts to authenticated;

-- elofizetesi csomag felhasznalonkent (csomagok.sql)
alter table public.user_settings add column if not exists plan text;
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

-- ===== AI-kérések naplója (ai-kerelmek.sql) =====
-- Minden AI-kérés (könyvírás, levél- és esszépontozás, AI tanár, olvasmány stb.) egy sor:
-- látszik, hogy fut, kész, vagy elakadt, és ha elakadt, miért. A diák a sajátját, az admin mindenkiét látja.
-- A könyvírás (kind 'book') a szerveren fut fejezetről fejezetre, a böngésző bezárása után is.
create table if not exists public.ai_requests (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
    kind text not null,                       -- az AI mód (gen_book_plan, grade_writing, chat …) vagy 'book'
    title text not null default '',
    status text not null default 'running' check (status in ('running', 'done', 'failed')),
    progress int not null default 0,          -- könyvnél: kész fejezetek
    total int not null default 0,             -- könyvnél: összes fejezet
    ref_id text,                              -- könyvnél: a content_items azonosítója
    page text,                                -- az oldal, ahonnan indult (pl. #/essay)
    error text,                               -- magyar nyelvű ok, ha elakadt
    error_code text,                          -- network, page_hidden, not_deployed, old_function, limit, timeout, ai_error …
    attempts int not null default 0,          -- szerveres újrapróbálkozások száma
    lease_until timestamptz,                  -- szerveres könyvírás: ameddig egy futás foglalja
    params jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    finished_at timestamptz
);
create index if not exists ai_requests_user on public.ai_requests (user_id, created_at desc);
create index if not exists ai_requests_running on public.ai_requests (status, updated_at) where status = 'running';
alter table public.ai_requests enable row level security;
drop policy if exists ai_requests_select on public.ai_requests;
create policy ai_requests_select on public.ai_requests for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists ai_requests_insert on public.ai_requests;
create policy ai_requests_insert on public.ai_requests for insert with check (user_id = auth.uid());
drop policy if exists ai_requests_update on public.ai_requests;
create policy ai_requests_update on public.ai_requests for update using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
drop policy if exists ai_requests_delete on public.ai_requests;
create policy ai_requests_delete on public.ai_requests for delete using (user_id = auth.uid() or public.is_admin());
grant select, insert, update, delete on public.ai_requests to authenticated;
grant all on public.ai_requests to service_role;

-- ===== Próbavizsgák válaszkulcsai a szerveren (valaszkulcs.sql) =====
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

-- ---------- tevékenységnapló és szerkesztési zár (supabase/naplo.sql) ----------

-- ---------- tevékenységnapló ----------
-- Minden fontos esemény egy sor. Csak az admin olvassa. A beállítások, szerepkörök és tartalmak
-- változását az adatbázis maga írja be (triggerek), így akkor is látszik, ha nem a weboldalról jött.
create table if not exists public.activity_log (
    id bigint generated always as identity primary key,
    at timestamptz not null default now(),
    user_id uuid references public.profiles(id) on delete set null,
    user_name text not null default '',
    area text not null default 'egyeb',      -- belepes, beallitas, felhasznalo, tartalom, szerkesztes, ai, egyeb
    action text not null,                    -- rövid magyar leírás, pl. „AI-keretek mentve”
    target text not null default '',         -- mire vonatkozik (felhasználó neve, anyag címe, beállítás része)
    ok boolean not null default true,
    error text,
    page text,
    details jsonb not null default '{}'::jsonb
);
create index if not exists activity_log_at on public.activity_log (at desc);
create index if not exists activity_log_user on public.activity_log (user_id, at desc);
alter table public.activity_log enable row level security;
drop policy if exists activity_log_select on public.activity_log;
create policy activity_log_select on public.activity_log for select using (public.is_admin());
-- közvetlen írás nincs: csak a log_event függvény és a triggerek írnak bele
revoke insert, update, delete on public.activity_log from authenticated, anon;
grant select on public.activity_log to authenticated;
grant all on public.activity_log to service_role;

-- a belépett felhasználó neve (ha nincs belépve: rendszer, pl. éjszakai gyártás)
create or replace function public.log_who() returns text
language sql stable security definer set search_path = public as $$
    select coalesce((select coalesce(nullif(full_name, ''), email) from public.profiles where id = auth.uid()), 'rendszer')
$$;

create or replace function public.log_write(p_area text, p_action text, p_target text default '', p_ok boolean default true,
    p_error text default null, p_page text default null, p_details jsonb default '{}'::jsonb) returns void
language sql security definer set search_path = public as $$
    insert into public.activity_log (user_id, user_name, area, action, target, ok, error, page, details)
    values (auth.uid(), public.log_who(), coalesce(p_area, 'egyeb'), left(coalesce(p_action, ''), 300), left(coalesce(p_target, ''), 300),
            coalesce(p_ok, true), left(p_error, 1000), left(p_page, 200), coalesce(p_details, '{}'::jsonb))
$$;
revoke all on function public.log_write(text, text, text, boolean, text, text, jsonb) from public, anon, authenticated;

-- a weboldal ezt hívja (belépés, kilépés, mentési hiba stb.); csak belépett felhasználó írhat, a saját nevében
create or replace function public.log_event(p_area text, p_action text, p_target text default '', p_ok boolean default true,
    p_error text default null, p_page text default null, p_details jsonb default '{}'::jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
    if auth.uid() is null then return; end if;
    -- egy felhasználó percenként legfeljebb 60 sort írhat (védelem a teleszemetelés ellen)
    if (select count(*) from public.activity_log where user_id = auth.uid() and at > now() - interval '1 minute') >= 60 then return; end if;
    perform public.log_write(p_area, p_action, p_target, p_ok, p_error, p_page, left(coalesce(p_details, '{}'::jsonb)::text, 4000)::jsonb);
exception when others then
    -- túl hosszú vagy hibás részletek: részletek nélkül írjuk be
    perform public.log_write(p_area, p_action, p_target, p_ok, p_error, p_page, '{}'::jsonb);
end $$;
revoke all on function public.log_event(text, text, text, boolean, text, text, jsonb) from public;
grant execute on function public.log_event(text, text, text, boolean, text, text, jsonb) to authenticated;

-- ---------- triggerek: beállítások ----------
create or replace function public.log_app_settings() returns trigger
language plpgsql security definer set search_path = public as $$
declare k text; changed text[] := '{}';
    names jsonb := '{"ai":"AI-keretek","modules":"menüpontok láthatósága","plans":"előfizetési csomagok","default_plan":"alapértelmezett csomag","autogen":"automatikus tartalomgyártás","content":"tanári anyagok jóváhagyása"}';
begin
    for k in select key from jsonb_each(coalesce(new.data, '{}'::jsonb)) union select key from jsonb_each(coalesce(old.data, '{}'::jsonb)) loop
        if (old.data -> k) is distinct from (new.data -> k) then changed := changed || coalesce(names ->> k, k); end if;
    end loop;
    if array_length(changed, 1) > 0 then
        perform public.log_write('beallitas', 'Beállítás módosítva: ' || array_to_string(changed, ', '), 'Admin › Beállítások', true, null, '#/settings',
            jsonb_build_object('elotte', (select jsonb_object_agg(key, value) from jsonb_each(old.data) where (old.data -> key) is distinct from (new.data -> key)),
                               'utana', (select jsonb_object_agg(key, value) from jsonb_each(new.data) where (old.data -> key) is distinct from (new.data -> key))));
    end if;
    return new;
end $$;
drop trigger if exists app_settings_log on public.app_settings;
create trigger app_settings_log after update on public.app_settings for each row execute function public.log_app_settings();

create or replace function public.log_user_settings() returns trigger
language plpgsql security definer set search_path = public as $$
declare who text;
begin
    select coalesce(nullif(full_name, ''), email) into who from public.profiles where id = coalesce(new.user_id, old.user_id);
    if tg_op = 'DELETE' then
        perform public.log_write('beallitas', 'Egyéni beállítás törölve (vissza a szerepkör szerintire)', coalesce(who, ''), true, null, '#/settings', to_jsonb(old));
    else
        perform public.log_write('beallitas', 'Egyéni beállítás / csomag módosítva', coalesce(who, ''), true, null, '#/settings',
            jsonb_build_object('elotte', case when tg_op = 'UPDATE' then to_jsonb(old) end, 'utana', to_jsonb(new)));
    end if;
    return coalesce(new, old);
end $$;
drop trigger if exists user_settings_log on public.user_settings;
create trigger user_settings_log after insert or update or delete on public.user_settings for each row execute function public.log_user_settings();

-- ---------- triggerek: felhasználók (szerepkör, szint, tanár, csak kiosztott) ----------
create or replace function public.log_profiles() returns trigger
language plpgsql security definer set search_path = public as $$
declare who text := coalesce(nullif(new.full_name, ''), new.email, '');
    ch text[] := '{}';
begin
    if new.role is distinct from old.role then ch := ch || ('szerepkör: ' || old.role || ' → ' || new.role); end if;
    if new.level is distinct from old.level then ch := ch || ('szint: ' || old.level || ' → ' || new.level); end if;
    if new.teacher_id is distinct from old.teacher_id then
        ch := ch || ('tanár: ' || coalesce((select coalesce(nullif(full_name, ''), email) from public.profiles where id = new.teacher_id), 'nincs'));
    end if;
    if new.only_assigned is distinct from old.only_assigned then ch := ch || ('csak kiosztott: ' || case when new.only_assigned then 'igen' else 'nem' end); end if;
    if array_length(ch, 1) > 0 then
        perform public.log_write('felhasznalo', 'Felhasználó módosítva: ' || array_to_string(ch, '; '), who, true, null, null, '{}'::jsonb);
    end if;
    return new;
end $$;
drop trigger if exists profiles_log on public.profiles;
create trigger profiles_log after update on public.profiles for each row execute function public.log_profiles();

create or replace function public.log_profiles_new() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    insert into public.activity_log (user_id, user_name, area, action, target)
    values (new.id, coalesce(nullif(new.full_name, ''), new.email, ''), 'belepes', 'Új regisztráció', coalesce(new.email, ''));
    return new;
end $$;
drop trigger if exists profiles_log_new on public.profiles;
create trigger profiles_log_new after insert on public.profiles for each row execute function public.log_profiles_new();

-- ---------- triggerek: közös bank / tanári anyagok ----------
create or replace function public.log_content() returns trigger
language plpgsql security definer set search_path = public as $$
declare st jsonb := '{"approved":"jóváhagyva","pending":"jóváhagyásra vár","rejected":"elutasítva"}';
    kinds jsonb := '{"reading":"olvasmány","letter":"levél","exam_part":"vizsgafeladat","book":"könyv","words":"szólista","grammar":"nyelvtan","reel":"reel","exam":"próbavizsga"}';
    t text;
begin
    t := coalesce(kinds ->> coalesce(new.kind, old.kind), coalesce(new.kind, old.kind)) || ' ' || coalesce(new.level, old.level) || ': ' || coalesce(new.title, old.title);
    if tg_op = 'INSERT' then
        perform public.log_write('tartalom', 'Új anyag (' || coalesce(st ->> new.status, new.status) || ')', t, true, null, null, jsonb_build_object('id', new.id));
    elsif tg_op = 'DELETE' then
        perform public.log_write('tartalom', 'Anyag törölve', t, true, null, null, jsonb_build_object('id', old.id));
    elsif new.status is distinct from old.status then
        perform public.log_write('tartalom', 'Anyag ' || coalesce(st ->> new.status, new.status), t, true, null, null, jsonb_build_object('id', new.id));
    elsif new.title is distinct from old.title or new.level is distinct from old.level or new.topic is distinct from old.topic
          or (new.data is distinct from old.data and new.kind not in ('book', 'exam')) then
        -- a könyv és a próbavizsga részenkénti írását nem naplózzuk itt (azt az AI-kérések mutatják)
        perform public.log_write('tartalom', 'Anyag szerkesztve', t, true, null, null, jsonb_build_object('id', new.id));
    end if;
    return coalesce(new, old);
end $$;
drop trigger if exists content_items_log on public.content_items;
create trigger content_items_log after insert or update or delete on public.content_items for each row execute function public.log_content();

-- ---------- szerkesztési zár (Módosítás gomb, visszaszámlálóval) ----------
-- Egy űrlapot (pl. settings.ai, users, student:<id>, content:<id>) egyszerre csak egy ember szerkeszthet.
-- A zár 10 percig él (a képernyőn visszaszámol); amíg dolgozol, a böngésző meghosszabbítja. Mentés vagy Mégse elengedi;
-- ha valaki bezárja a lapot vagy otthagyja, magától lejár, és a következő ember szerkesztheti.
create table if not exists public.edit_locks (
    resource text primary key,
    user_id uuid not null references public.profiles(id) on delete cascade,
    user_name text not null default '',
    label text not null default '',
    locked_at timestamptz not null default now(),
    expires_at timestamptz not null
);
alter table public.edit_locks enable row level security;
drop policy if exists edit_locks_select on public.edit_locks;
create policy edit_locks_select on public.edit_locks for select using (auth.uid() is not null);
revoke insert, update, delete on public.edit_locks from authenticated, anon;
grant select on public.edit_locks to authenticated;
grant all on public.edit_locks to service_role;

-- zár kérése. Válasz: {"ok": true, "until": "…"} vagy {"ok": false, "user_name": "…", "since": "…", "until": "…"}
create or replace function public.lock_take(p_resource text, p_label text default '', p_minutes int default 10) returns jsonb
language plpgsql security definer set search_path = public as $$
declare l public.edit_locks; mine boolean;
begin
    if auth.uid() is null then return jsonb_build_object('ok', false, 'user_name', '', 'error', 'auth'); end if;
    if coalesce(public.my_role(), '') not in ('admin', 'teacher') then return jsonb_build_object('ok', false, 'user_name', '', 'error', 'role'); end if;
    -- a saját, még élő zár meghosszabbítása (a böngésző kéri, amíg dolgozol): nem új bejegyzés a naplóban
    mine := exists (select 1 from public.edit_locks where resource = p_resource and user_id = auth.uid() and expires_at > now());
    -- egyszerre kérők közül csak egy nyerhet: a meglévő zárat csak a gazdája vagy lejárta után lehet átírni
    insert into public.edit_locks (resource, user_id, user_name, label, locked_at, expires_at)
    values (p_resource, auth.uid(), public.log_who(), coalesce(p_label, ''), now(), now() + make_interval(mins => greatest(1, least(coalesce(p_minutes, 10), 60))))
    on conflict (resource) do update set user_id = excluded.user_id, user_name = excluded.user_name, label = excluded.label,
        locked_at = case when mine then public.edit_locks.locked_at else excluded.locked_at end, expires_at = excluded.expires_at
        where public.edit_locks.user_id = excluded.user_id or public.edit_locks.expires_at <= now()
    returning * into l;
    if l.resource is null then
        select * into l from public.edit_locks where resource = p_resource;
        return jsonb_build_object('ok', false, 'user_name', l.user_name, 'since', l.locked_at, 'until', l.expires_at);
    end if;
    if not mine then perform public.log_write('szerkesztes', 'Módosítás megkezdve', coalesce(nullif(p_label, ''), p_resource), true, null, null, jsonb_build_object('resource', p_resource)); end if;
    return jsonb_build_object('ok', true, 'until', l.expires_at);
end $$;
revoke all on function public.lock_take(text, text, int) from public;
grant execute on function public.lock_take(text, text, int) to authenticated;

-- zár elengedése. p_how: 'save' (Mentés), 'cancel' (Mégse), 'leave' (elnavigált mentés nélkül), 'expired' (lejárt az idő)
create or replace function public.lock_release(p_resource text, p_how text default 'save', p_label text default '') returns void
language plpgsql security definer set search_path = public as $$
declare msg text;
begin
    delete from public.edit_locks where resource = p_resource and user_id = auth.uid();
    -- akinek nem volt zárja (pl. közben lejárt és más vette át), annál csak a lejáratot írjuk be
    if not found and p_how <> 'expired' then return; end if;
    msg := case p_how when 'save' then 'Módosítás mentve' when 'cancel' then 'Módosítás elvetve (Mégse)'
        when 'expired' then 'Módosítás lejárt, mentés nélkül' else 'Módosítás félbehagyva (elnavigált, mentés nélkül)' end;
    perform public.log_write('szerkesztes', msg, coalesce(nullif(p_label, ''), p_resource), p_how in ('save', 'cancel'), null, null, jsonb_build_object('resource', p_resource));
end $$;
revoke all on function public.lock_release(text, text, text) from public;
grant execute on function public.lock_release(text, text, text) to authenticated;

-- régi naplósorok takarítása (opcionális, kézzel futtatható): delete from public.activity_log where at < now() - interval '1 year';

-- ---------- heti bajnoksag (supabase/bajnoksag.sql) ----------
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

-- ---------- a Haztomb ranglistaja (supabase/haztomb.sql) ----------
-- Londinium: a Haztomb jatek ranglistaja. Az SQL Editorban egyben lefuttatni (ujrafuttathato).
-- Elotte kell: bajnoksag.sql (a becenev es a figura onnan jon, igy egy tanulonak mindenhol ugyanaz a beceneve).
--
-- A pontszamot a bongeszo kuldi, ezert a szerver ezt ellenorzi: a jatekot a szerveren kellett elkezdeni, egy jatek
-- egyszer adhato be, es a pont nem lehet tobb, mint amennyi az eltelt ido es a jo valaszok alatt osszejohet.

create table if not exists public.block_games (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    level text not null check (level in ('A1', 'A2', 'B1', 'B2', 'C1')),
    started_at timestamptz not null default now(),
    finished_at timestamptz,
    score int,
    good int,
    total int
);
create index if not exists block_games_top on public.block_games (level, score desc) where finished_at is not null;
create index if not exists block_games_user on public.block_games (user_id);
alter table public.block_games enable row level security;
revoke all on public.block_games from public, anon, authenticated;
grant all on public.block_games to service_role;

create or replace function public.blocks_start(p_level text) returns uuid
language plpgsql security definer set search_path = public as $$
declare u uuid := public.cup_uid(); k uuid;
begin
    -- a be nem fejezett jatekokbol csak a legutobbi maradhat meg (azt lehet folytatni)
    delete from public.block_games where user_id = u and finished_at is null;
    insert into public.block_games (user_id, level) values (u, p_level) returning id into k;
    return k;
end $$;

create or replace function public.blocks_finish(p_id uuid, p_score int, p_good int, p_total int) returns boolean
language plpgsql security definer set search_path = public as $$
declare u uuid := public.cup_uid(); g public.block_games; secs numeric;
begin
    select * into g from public.block_games where id = p_id and user_id = u and finished_at is null for update;
    if g.id is null then return false; end if;
    secs := extract(epoch from (now() - g.started_at));
    if p_score is null or p_good is null or p_total is null or p_score < 0 or p_good < 0 or p_total < p_good
       or p_total > secs + 5 or p_score > 200 + secs * 40 or p_score > 200 + p_total * 600 then
        delete from public.block_games where id = g.id;
        return false;
    end if;
    update public.block_games set finished_at = now(), score = p_score, good = p_good, total = p_total where id = g.id;
    return true;
end $$;

-- a szint ranglistaja: jatekosonkent a legjobb eredmeny; elso tiz es a sajat hely. Csak becenev megy ki, nev es azonosito nem.
create or replace function public.blocks_top(p_level text, p_week boolean default false) returns jsonb
language sql stable security definer set search_path = public as $$
    with best as (
        select distinct on (g.user_id) g.user_id, g.score, g.finished_at
        from public.block_games g
        where g.level = p_level and g.finished_at is not null and g.score > 0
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

revoke all on function public.blocks_start(text), public.blocks_finish(uuid, int, int, int), public.blocks_top(text, boolean) from public, anon, authenticated;
grant execute on function public.blocks_start(text), public.blocks_finish(uuid, int, int, int), public.blocks_top(text, boolean) to authenticated;

-- ---------- a Szofutar ranglistaja (supabase/szofutar.sql) ----------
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
-- Londinium: forum (#/forum). Az SQL Editorban egyben lefuttatni (ujrafuttathato).
-- Elotte kell: bajnoksag.sql (a becenev onnan jon, igy egy tanulonak mindenhol ugyanaz a beceneve).
--
-- A tablakat a bongeszo se olvasni, se irni nem tudja, csak a lenti fuggvenyeken at. A tanulok egymasrol csak a becenevet latjak;
-- a teljes nevet egyedul az admin kapja meg. A weboldal es az app ugyanezeket a fuggvenyeket hivja.
-- Kitiltas a forumbol: Admin > Beallitasok > egyeni beallitas, "Forum" kikapcsolva (ezt a szerver is ellenorzi).

create table if not exists public.forum_topics (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    kind text not null check (kind in ('hiba', 'ötlet', 'kérdés', 'egyéb')),
    title text not null check (length(title) between 3 and 120),
    body text not null check (length(body) between 3 and 4000),
    status text not null default 'nyitott' check (status in ('nyitott', 'folyamatban', 'kész')),
    created_at timestamptz not null default now(),
    last_at timestamptz not null default now()
);
create table if not exists public.forum_replies (
    id uuid primary key default gen_random_uuid(),
    topic_id uuid not null references public.forum_topics(id) on delete cascade,
    user_id uuid not null references public.profiles(id) on delete cascade,
    body text not null check (length(body) between 1 and 4000),
    created_at timestamptz not null default now()
);
-- az AI valasza (ugyfelszolgalat.sql): nincs szerzoje, es egy oldalra mutathat
alter table public.forum_replies alter column user_id drop not null;
alter table public.forum_replies add column if not exists ai boolean not null default false;
alter table public.forum_replies add column if not exists link text;
-- jelentes: pontosan az egyik mezo van kitoltve
create table if not exists public.forum_reports (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    topic_id uuid references public.forum_topics(id) on delete cascade,
    reply_id uuid references public.forum_replies(id) on delete cascade,
    created_at timestamptz not null default now(),
    check (num_nonnulls(topic_id, reply_id) = 1),
    unique (user_id, topic_id),
    unique (user_id, reply_id)
);
-- akinek az irasait valaki elrejtette maga elol
create table if not exists public.forum_hidden (
    user_id uuid not null references public.profiles(id) on delete cascade,
    author_id uuid not null references public.profiles(id) on delete cascade,
    primary key (user_id, author_id)
);
create index if not exists forum_topics_last on public.forum_topics (last_at desc);
create index if not exists forum_topics_user on public.forum_topics (user_id, created_at);
create index if not exists forum_replies_topic on public.forum_replies (topic_id, created_at);
create index if not exists forum_replies_user on public.forum_replies (user_id, created_at);
create index if not exists forum_reports_topic on public.forum_reports (topic_id);
create index if not exists forum_reports_reply on public.forum_reports (reply_id);

alter table public.forum_topics enable row level security;
alter table public.forum_replies enable row level security;
alter table public.forum_reports enable row level security;
alter table public.forum_hidden enable row level security;
revoke all on public.forum_topics, public.forum_replies, public.forum_reports, public.forum_hidden from public, anon, authenticated;
grant all on public.forum_topics, public.forum_replies, public.forum_reports, public.forum_hidden to service_role;

-- ---------- belso segedek (a bongeszo nem hivhatja) ----------
-- a belepett tanulo; hiba, ha nincs belepve, vagy az admin kikapcsolta neki a forumot
create or replace function public.forum_uid() returns uuid
language plpgsql stable security definer set search_path = public as $$
declare u uuid := public.cup_uid(); off boolean := false;
begin
    if not public.is_admin() and to_regclass('public.user_settings') is not null then
        select coalesce(modules ->> 'forum' = 'false', false) into off from public.user_settings where user_id = u;
        if off then raise exception 'A fórum most nincs bekapcsolva neked.'; end if;
    end if;
    return u;
end $$;

-- a szerzo adatai, ahogy a hivo lathatja
create or replace function public.forum_author(p_user uuid) returns jsonb
language sql stable security definer set search_path = public as $$
    select jsonb_build_object('nick', coalesce(c.nick, 'Névtelen'), 'avatar', coalesce(c.avatar, '🦊'), 'role', p.role, 'me', p.id = auth.uid())
        || case when public.is_admin() then jsonb_build_object('name', coalesce(nullif(p.full_name, ''), p.email)) else '{}'::jsonb end
    from public.profiles p left join public.cup_players c on c.user_id = p.id where p.id = p_user
$$;

create or replace function public.forum_need_nick(u uuid) returns void
language plpgsql stable security definer set search_path = public as $$
begin
    if not exists (select 1 from public.cup_players where user_id = u) then raise exception 'Előbb válassz becenevet.'; end if;
end $$;

-- ---------- amit az oldal es az app hiv ----------
-- a bajnoksaggal kozos becenev; aki ott nem jatekos, az ettol meg nem kerul fel a ranglistara
create or replace function public.forum_nick(p_nick text) returns text
language plpgsql security definer set search_path = public as $$
declare u uuid := public.forum_uid(); old public.cup_players;
begin
    if not public.is_admin() and lower(coalesce(p_nick, '')) ~ 'admin|londinium' then raise exception 'Ez a becenév nem választható, próbálj másikat.'; end if;
    select * into old from public.cup_players where user_id = u;
    begin
        perform public.cup_join(p_nick, old.avatar);
    exception when raise_exception then
        raise exception '%', replace(sqlerrm, 'a ranglistát', 'a fórumot');
    end;
    if not coalesce(old.active, false) then update public.cup_players set active = false where user_id = u; end if;
    return (select nick from public.cup_players where user_id = u);
end $$;

-- temak, a legutobb irt elol. p_view: 'all', 'mine' (amit en nyitottam, vagy ahova irtam), 'reported' (csak admin)
create or replace function public.forum_list(p_kind text default null, p_view text default 'all', p_before timestamptz default null) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare u uuid := public.forum_uid(); adm boolean := public.is_admin(); res jsonb;
begin
    if p_view = 'reported' and not adm then raise exception 'Ehhez admin jog kell.'; end if;
    with hit as (
        select t.* from public.forum_topics t
        where (p_kind is null or t.kind = p_kind)
          and (p_before is null or t.last_at < p_before)
          and not exists (select 1 from public.forum_hidden h where h.user_id = u and h.author_id = t.user_id)
          and (p_view <> 'mine' or t.user_id = u or exists (select 1 from public.forum_replies r where r.topic_id = t.id and r.user_id = u))
          and (p_view <> 'reported' or exists (select 1 from public.forum_reports x left join public.forum_replies r on r.id = x.reply_id
                                               where x.topic_id = t.id or r.topic_id = t.id))
        order by t.last_at desc limit 31
    ), page as (select * from hit order by last_at desc limit 30)
    select jsonb_build_object(
        'admin', adm,
        'nick', (select nick from public.cup_players where user_id = u),
        'hidden', (select count(*) from public.forum_hidden where user_id = u),
        'reported', case when adm then (select count(*) from public.forum_reports) else 0 end,
        'more', (select count(*) from hit) > 30,
        'topics', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'kind', t.kind, 'title', t.title, 'body', left(t.body, 160), 'status', t.status,
                'created_at', t.created_at, 'last_at', t.last_at, 'author', public.forum_author(t.user_id),
                'replies', (select count(*) from public.forum_replies r where r.topic_id = t.id
                            and not exists (select 1 from public.forum_hidden h where h.user_id = u and h.author_id = r.user_id))) order by t.last_at desc) from page t), '[]'::jsonb))
    into res;
    return res;
end $$;

-- egy tema a valaszokkal; null, ha nincs (mar), vagy a szerzojet elrejtette
create or replace function public.forum_topic(p_id uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare u uuid := public.forum_uid(); adm boolean := public.is_admin(); res jsonb;
begin
    select jsonb_build_object('id', t.id, 'kind', t.kind, 'title', t.title, 'body', t.body, 'status', t.status, 'created_at', t.created_at,
        'author', public.forum_author(t.user_id), 'admin', adm,
        'nick', (select nick from public.cup_players where user_id = u),
        'reports', case when adm then (select count(*) from public.forum_reports x where x.topic_id = t.id) else 0 end,
        'replies', coalesce((select jsonb_agg(jsonb_build_object('id', r.id, 'body', r.body, 'link', r.link, 'created_at', r.created_at,
                'author', case when r.ai then jsonb_build_object('nick', 'Londinium AI', 'avatar', '🤖', 'role', 'ai', 'me', false) else public.forum_author(r.user_id) end,
                'reports', case when adm then (select count(*) from public.forum_reports x where x.reply_id = r.id) else 0 end) order by r.created_at, r.id)
            from public.forum_replies r where r.topic_id = t.id
              and not exists (select 1 from public.forum_hidden h where h.user_id = u and h.author_id = r.user_id)), '[]'::jsonb))
    into res from public.forum_topics t
    where t.id = p_id and not exists (select 1 from public.forum_hidden h where h.user_id = u and h.author_id = t.user_id);
    return res;
end $$;

create or replace function public.forum_post(p_kind text, p_title text, p_body text) returns uuid
language plpgsql security definer set search_path = public as $$
declare u uuid := public.forum_uid(); k uuid; ti text := btrim(regexp_replace(coalesce(p_title, ''), '\s+', ' ', 'g')); b text := btrim(coalesce(p_body, ''), E' \n\r\t');
begin
    perform public.forum_need_nick(u);
    if p_kind is null or p_kind not in ('hiba', 'ötlet', 'kérdés', 'egyéb') then raise exception 'Válaszd ki, miről szól a téma.'; end if;
    if length(ti) not between 3 and 120 then raise exception 'A cím 3–120 karakter legyen.'; end if;
    if length(b) not between 3 and 4000 then raise exception 'A szöveg 3–4000 karakter legyen.'; end if;
    if not public.is_admin() and (select count(*) from public.forum_topics where user_id = u and created_at > now() - interval '1 day') >= 10 then
        raise exception 'Ma már 10 témát nyitottál. Holnap újra írhatsz.';
    end if;
    insert into public.forum_topics (user_id, kind, title, body) values (u, p_kind, ti, b) returning id into k;
    return k;
end $$;

create or replace function public.forum_reply(p_topic uuid, p_body text) returns uuid
language plpgsql security definer set search_path = public as $$
declare u uuid := public.forum_uid(); k uuid; b text := btrim(coalesce(p_body, ''), E' \n\r\t');
begin
    perform public.forum_need_nick(u);
    if length(b) not between 1 and 4000 then raise exception 'A válasz 1–4000 karakter legyen.'; end if;
    if not public.is_admin() and (select count(*) from public.forum_replies where user_id = u and created_at > now() - interval '1 hour') >= 30 then
        raise exception 'Egy óra alatt legfeljebb 30 választ írhatsz. Próbáld később.';
    end if;
    update public.forum_topics set last_at = now() where id = p_topic;
    if not found then raise exception 'Ezt a témát közben törölték.'; end if;
    insert into public.forum_replies (topic_id, user_id, body) values (p_topic, u, b) returning id into k;
    return k;
end $$;

-- torles: az admin barmit; a szerzo a sajat valaszat, es a sajat temajat, amig mas nem irt bele. p_what: 'topic' vagy 'reply'
create or replace function public.forum_delete(p_what text, p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
declare u uuid := public.forum_uid(); adm boolean := public.is_admin(); t public.forum_topics; r public.forum_replies; owner uuid; txt text;
begin
    if p_what = 'topic' then
        select * into t from public.forum_topics where id = p_id for update;
        if t.id is null then return; end if;
        if not adm and t.user_id <> u then raise exception 'Csak a saját témádat törölheted.'; end if;
        if not adm and exists (select 1 from public.forum_replies where topic_id = t.id and user_id <> u) then
            raise exception 'Már válaszoltak rá, ezért ezt a témát csak az admin törölheti.';
        end if;
        delete from public.forum_topics where id = t.id;
        owner := t.user_id; txt := t.title;
    elsif p_what = 'reply' then
        select * into r from public.forum_replies where id = p_id;
        if r.id is null then return; end if;
        if not adm and r.user_id is distinct from u then raise exception 'Csak a saját válaszodat törölheted.'; end if;
        delete from public.forum_replies where id = r.id;
        update public.forum_topics f set last_at = coalesce((select max(created_at) from public.forum_replies where topic_id = f.id), f.created_at) where f.id = r.topic_id;
        owner := r.user_id; txt := r.body;
    else
        raise exception 'Ismeretlen művelet.';
    end if;
    -- mas irasanak torlese bekerul a tevekenysegnaploba (ha a naplo.sql mar lefutott)
    if owner <> u and to_regclass('public.activity_log') is not null then
        perform public.log_write('forum', case p_what when 'topic' then 'Fórumtéma törölve' else 'Fórumválasz törölve' end, left(txt, 200));
    end if;
end $$;

create or replace function public.forum_status(p_topic uuid, p_status text) returns void
language plpgsql security definer set search_path = public as $$
begin
    if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;
    update public.forum_topics set status = p_status where id = p_topic;
end $$;

-- jelentes az adminnak; az admin a p_clear-rel jelzi, hogy atnezte, es rendben van
create or replace function public.forum_report(p_what text, p_id uuid, p_clear boolean default false) returns void
language plpgsql security definer set search_path = public as $$
declare u uuid := public.forum_uid();
begin
    if p_what not in ('topic', 'reply') then raise exception 'Ismeretlen művelet.'; end if;
    if p_clear then
        if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;
        delete from public.forum_reports where case p_what when 'topic' then topic_id else reply_id end = p_id;
        return;
    end if;
    insert into public.forum_reports (user_id, topic_id, reply_id)
    values (u, case when p_what = 'topic' then p_id end, case when p_what = 'reply' then p_id end) on conflict do nothing;
exception when foreign_key_violation then
    raise exception 'Ezt közben törölték.';
end $$;

-- a szerzo minden irasanak elrejtese magam elol; p_what = 'none': mindenki ujra latszik
create or replace function public.forum_hide(p_what text, p_id uuid default null) returns void
language plpgsql security definer set search_path = public as $$
declare u uuid := public.forum_uid(); a uuid;
begin
    if p_what = 'none' then delete from public.forum_hidden where user_id = u; return; end if;
    if p_what = 'topic' then select user_id into a from public.forum_topics where id = p_id;
    else select user_id into a from public.forum_replies where id = p_id; end if;
    if a is null or a = u then return; end if;
    if (select role from public.profiles where id = a) = 'admin' then raise exception 'Az admin üzenetei nem rejthetők el.'; end if;
    insert into public.forum_hidden (user_id, author_id) values (u, a) on conflict do nothing;
end $$;

revoke all on function public.forum_uid(), public.forum_author(uuid), public.forum_need_nick(uuid) from public, anon, authenticated;
revoke all on function public.forum_nick(text), public.forum_list(text, text, timestamptz), public.forum_topic(uuid), public.forum_post(text, text, text),
    public.forum_reply(uuid, text), public.forum_delete(text, uuid), public.forum_status(uuid, text), public.forum_report(text, uuid, boolean),
    public.forum_hide(text, uuid) from public, anon, authenticated;
grant execute on function public.forum_nick(text), public.forum_list(text, text, timestamptz), public.forum_topic(uuid), public.forum_post(text, text, text),
    public.forum_reply(uuid, text), public.forum_delete(text, uuid), public.forum_status(uuid, text), public.forum_report(text, uuid, boolean),
    public.forum_hide(text, uuid) to authenticated;
notify pgrst, 'reload schema';

-- ===== Éjszakai feladatgyártás (ejszakai-gyartas.sql) =====
-- új típus a közös bankban: 'exam' = teljes próbavizsga, válaszok nélkül (a kulcs az exam_keys táblában van)
alter table public.content_items drop constraint if exists content_items_kind_check;
alter table public.content_items add constraint content_items_kind_check
    check (kind in ('reading', 'letter', 'exam_part', 'book', 'words', 'grammar', 'reel', 'exam'));

-- készlet és felhasználás: ahol a legkevesebb megoldatlan feladat maradt, oda készül új.
-- s = hány jóváhagyott AI-feladat van, u = a legszorgalmasabb diák hányat csinált már meg belőlük.
-- Kulcs: "reading|B1", "listening|A2", próbavizsgánál "exam|ECL|B2" (itt u-ban az oldal saját próbavizsgái is számítanak).
create or replace function public.autogen_stock() returns jsonb
language sql stable security definer set search_path = public as $$
    with items as (
        select id, case when kind = 'exam' then 'exam|' || topic
                        when kind = 'exam_part' and data ->> 'skill' = 'listening' then 'listening'
                        else kind end || '|' || level as k
        from content_items
        where (status = 'approved' and kind in ('reading', 'letter', 'exam_part', 'grammar', 'words')) or (kind = 'exam' and status <> 'rejected')
    ),
    done as (
        select p.user_id, i.k, count(distinct i.id) as n
        from progress p join profiles u on u.id = p.user_id and u.role = 'student'
        join items i on i.id::text = substr(p.module_id, 4)
        where p.module_id ~ '^(ai|lx|xb)-'
        group by 1, 2
        union all
        select user_id, k, count(*) from (
            select distinct r.user_id, r.exam_id, coalesce(i.k, 'exam|' || case split_part(r.exam_id, '-', 2)
                when 'lc' then 'LanguageCert' when 'ecl' then 'ECL' when 'origo' then 'Origó' when 'bme' then 'BME' when 'cam' then 'Cambridge' end
                || '|' || upper(split_part(r.exam_id, '-', 3))) as k
            from exam_results r join profiles u on u.id = r.user_id and u.role = 'student'
            left join items i on r.exam_id = 'x-g-' || i.id::text
            where r.exam_id ~ '^x-[a-z]+-[abc][12]-t\d+$' or i.id is not null
        ) x where k is not null group by 1, 2
    )
    select jsonb_build_object(
        's', coalesce((select jsonb_object_agg(k, n) from (select k, count(*) as n from items group by k) a), '{}'::jsonb),
        'u', coalesce((select jsonb_object_agg(k, n) from (select k, max(n) as n from done group by k) b), '{}'::jsonb))
$$;
revoke all on function public.autogen_stock() from public, anon, authenticated;
grant execute on function public.autogen_stock() to service_role;

-- a szerver írja a kulcsokat
grant select, insert, update, delete on public.exam_keys to service_role;

-- ===== Ügyfélszolgálat (ugyfelszolgalat.sql) =====
-- Londinium: ugyfelszolgalat. Az SQL Editorban egyben lefuttatni (ujrafuttathato).
-- Elotte kell: kapcsolat.sql, forum.sql.
--
-- Mi tortenik, ha valaki ir a Kapcsolat oldalon vagy a forumban:
--   1. az irasa bekerul a support_events sorba, es az "ugyfelszolgalat" edge fuggveny azonnal elindul (support_kick);
--   2. ha van ra kesz megoldas, az AI valaszol, kulonben a keres emberre var;
--   3. a bekuldo visszaigazolo levelet kap, a kezelok pedig ertesitest.
-- Kezelo: minden admin, es akit az admin a support_agents tablaba felvesz. A nem admin kezelo a bekuldo e-mail cimet nem latja.
-- Ha a fuggveny vagy a levelkuldes nincs beallitva, az irasok akkor is rendben bekerulnek.

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- ---------- tablak ----------
create table if not exists public.support_config (
    id boolean primary key default true check (id),
    cron_secret text not null default (gen_random_uuid()::text || gen_random_uuid()::text),
    last_run timestamptz,                 -- mikor futott utoljara a fuggveny (null: meg nincs telepitve)
    mail_ready boolean not null default false,
    mail_error text                       -- az utolso levelkuldesi hiba; sikeres kuldeskor torlodik
);
insert into public.support_config (id) values (true) on conflict do nothing;

create table if not exists public.support_agents (
    user_id uuid primary key references public.profiles(id) on delete cascade,
    created_at timestamptz not null default now()
);

-- valaszolhat-e a belepett felhasznalo a beerkezett keresekre
create or replace function public.is_support() returns boolean
language sql stable security definer set search_path = public as $$
    select public.is_admin() or exists (select 1 from public.support_agents where user_id = auth.uid())
$$;

-- a keresek (feedback) allapota: 'új' = emberre var, 'megválaszolva' = az AI vagy egy kezelo valaszolt, 'kész' = lezarva
alter table public.feedback drop constraint if exists feedback_status_check;
alter table public.feedback add constraint feedback_status_check check (status in ('új', 'megválaszolva', 'kész'));
-- mit tett az AI: 'nincs' = nem latta, 'keres' = most nezi, 'megoldotta', 'továbbadta' = embernek hagyta
alter table public.feedback add column if not exists ai_state text not null default 'nincs';
alter table public.feedback drop constraint if exists feedback_ai_state_check;
alter table public.feedback add constraint feedback_ai_state_check check (ai_state in ('nincs', 'keres', 'megoldotta', 'továbbadta'));
-- a fiok torlesevel a keresei is torlodnek
alter table public.feedback drop constraint if exists feedback_user_id_fkey;
alter table public.feedback add constraint feedback_user_id_fkey foreign key (user_id) references public.profiles(id) on delete cascade;

-- a kereshez tartozo beszelgetes (az elso uzenet a feedback.message)
create table if not exists public.feedback_messages (
    id uuid primary key default gen_random_uuid(),
    feedback_id uuid not null references public.feedback(id) on delete cascade,
    user_id uuid references public.profiles(id) on delete set null,
    who text not null check (who in ('ai', 'staff', 'user')),
    body text not null check (length(body) between 1 and 4000),
    link text,                            -- az oldal egy helye, pl. '#/profile'
    created_at timestamptz not null default now()
);
create index if not exists feedback_messages_idx on public.feedback_messages (feedback_id, created_at);

-- a kezelok altal jovahagyott kerdes-valasz parok, amelyeket az AI legkozelebb hasznalhat
create table if not exists public.support_kb (
    id uuid primary key default gen_random_uuid(),
    question text not null check (length(question) between 3 and 200),
    answer text not null check (length(answer) between 1 and 4000),
    created_at timestamptz not null default now()
);

-- feldolgozasra varo esemenyek. steps: mi keszult mar el, hogy ujraprobalaskor senki ne kapjon ketszer levelet
create table if not exists public.support_events (
    id bigserial primary key,
    kind text not null check (kind in ('ticket', 'user_msg', 'staff_msg', 'topic', 'reply')),
    ref uuid not null,
    steps jsonb not null default '{}'::jsonb,
    tries int not null default 0,
    next_at timestamptz not null default now(),
    done_at timestamptz,
    error text,
    created_at timestamptz not null default now()
);
create index if not exists support_events_open on public.support_events (next_at) where done_at is null;

-- kinek, mirol ment level (a napi keret es a forum-ertesitesek osszevonasa miatt)
create table if not exists public.support_mails (
    id bigserial primary key,
    user_id uuid not null references public.profiles(id) on delete cascade,
    kind text not null,
    ref uuid,
    sent_at timestamptz not null default now()
);
create index if not exists support_mails_idx on public.support_mails (user_id, ref, sent_at);

-- aki nem ker levelet a forumtemaira erkezo valaszokrol
create table if not exists public.support_mail_off (
    user_id uuid primary key references public.profiles(id) on delete cascade
);

-- ---------- jogok ----------
alter table public.support_config enable row level security;
alter table public.support_agents enable row level security;
alter table public.feedback_messages enable row level security;
alter table public.support_kb enable row level security;
alter table public.support_events enable row level security;
alter table public.support_mails enable row level security;
alter table public.support_mail_off enable row level security;
revoke all on public.support_config, public.support_agents, public.feedback_messages, public.support_kb, public.support_events,
    public.support_mails, public.support_mail_off from public, anon, authenticated;
grant all on public.support_config, public.support_agents, public.feedback_messages, public.support_kb, public.support_events,
    public.support_mails, public.support_mail_off to service_role;
grant usage, select on sequence public.support_events_id_seq, public.support_mails_id_seq to service_role;

-- a beszelgetest a kerdezo es a kezelok olvashatjak; irni csak a support_reply fuggvennyel lehet
grant select (id, feedback_id, who, body, link, created_at) on public.feedback_messages to authenticated;
drop policy if exists feedback_messages_select on public.feedback_messages;
create policy feedback_messages_select on public.feedback_messages for select
    using (exists (select 1 from public.feedback f where f.id = feedback_id and (f.user_id = auth.uid() or public.is_support())));

drop policy if exists feedback_select on public.feedback;
create policy feedback_select on public.feedback for select using (user_id = auth.uid() or public.is_support());
drop policy if exists feedback_update on public.feedback;
create policy feedback_update on public.feedback for update using (public.is_support()) with check (public.is_support());
revoke update on public.feedback from authenticated;
grant update (status) on public.feedback to authenticated;      -- az uzenet szovegen utolag senki nem valtoztat

-- ---------- csatolmanyok: kep, PDF, Word- vagy szovegfajl egy kereshez vagy a hozza irt uzenethez ----------
-- Zart tarhely. Mindenki a sajat mappajaba (<felhasznalo>/<veletlen nev>) tolt fel; megnyitni csak a kerdezo es a kezelok tudjak.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bejelentes', 'bejelentes', false, 10485760, array['image/jpeg', 'application/pdf', 'text/plain', 'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- [{ path, name, type, size }]
alter table public.feedback add column if not exists files jsonb not null default '[]'::jsonb;
alter table public.feedback_messages add column if not exists files jsonb not null default '[]'::jsonb;
create index if not exists feedback_files on public.feedback using gin (files jsonb_path_ops);
create index if not exists feedback_messages_files on public.feedback_messages using gin (files jsonb_path_ops);
grant select (files) on public.feedback_messages to authenticated;

-- csak a sajat, valoban feltoltott fajl csatolhato; a tipus es a meret a tarhelyrol jon, nem a bekuldotol
create or replace function public.support_files(p_files jsonb, p_user uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare n int; r jsonb;
begin
    if p_files is null or p_files = '[]'::jsonb then return '[]'::jsonb; end if;
    if jsonb_typeof(p_files) <> 'array' then raise exception 'Hibás csatolmány.'; end if;
    n := jsonb_array_length(p_files);
    if n > 5 then raise exception 'Egyszerre legfeljebb 5 fájlt csatolhatsz.'; end if;
    select jsonb_agg(jsonb_build_object('path', o.name, 'name', left(coalesce(nullif(btrim(x.f->>'name'), ''), 'fájl'), 120),
            'type', coalesce(o.metadata->>'mimetype', ''), 'size', coalesce((o.metadata->>'size')::bigint, 0)) order by x.i) into r
        from jsonb_array_elements(p_files) with ordinality x(f, i)
        join storage.objects o on o.bucket_id = 'bejelentes' and o.name = x.f->>'path' and split_part(o.name, '/', 1) = p_user::text;
    if coalesce(jsonb_array_length(r), 0) <> n then raise exception 'A csatolmány feltöltése nem sikerült. Vedd ki, és csatold újra.'; end if;
    return r;
end $$;

create or replace function public.support_can_upload(p_name text) returns boolean
language sql stable security definer set search_path = public as $$
    select auth.uid() is not null and split_part(p_name, '/', 1) = auth.uid()::text and (public.is_support() or
        (select count(*) from storage.objects where bucket_id = 'bejelentes' and name like auth.uid()::text || '/%' and created_at > now() - interval '1 day') < 40)
$$;
create or replace function public.support_can_open(p_name text) returns boolean
language sql stable security definer set search_path = public as $$
    select auth.uid() is not null and (split_part(p_name, '/', 1) = auth.uid()::text or public.is_support() or exists (
        select 1 from public.feedback_messages m join public.feedback f on f.id = m.feedback_id
        where f.user_id = auth.uid() and m.files @> jsonb_build_array(jsonb_build_object('path', p_name))))
$$;
drop policy if exists bejelentes_feltolt on storage.objects;
create policy bejelentes_feltolt on storage.objects for insert to authenticated with check (bucket_id = 'bejelentes' and public.support_can_upload(name));
drop policy if exists bejelentes_olvas on storage.objects;
create policy bejelentes_olvas on storage.objects for select to authenticated using (bucket_id = 'bejelentes' and public.support_can_open(name));

-- amihez mar nem tartozik keres (torolt fiok, felbehagyott kuldes): az "ugyfelszolgalat" fuggveny torli
create or replace function public.support_lost_files() returns setof text
language sql stable security definer set search_path = public as $$
    select o.name from storage.objects o where o.bucket_id = 'bejelentes' and o.created_at < now() - interval '1 day'
        and not exists (select 1 from public.feedback f where f.files @> jsonb_build_array(jsonb_build_object('path', o.name)))
        and not exists (select 1 from public.feedback_messages m where m.files @> jsonb_build_array(jsonb_build_object('path', o.name)))
    limit 100
$$;
revoke all on function public.support_files(jsonb, uuid), public.support_can_upload(text), public.support_can_open(text), public.support_lost_files() from public, anon, authenticated;
grant execute on function public.support_can_upload(text), public.support_can_open(text) to authenticated;
grant execute on function public.support_lost_files() to service_role;

-- ---------- a fuggveny inditasa ----------
create or replace function public.support_kick() returns void
language plpgsql security definer set search_path = public as $$
begin
    perform net.http_post(
        url := 'https://xfayrqswpipipcfwearn.supabase.co/functions/v1/ugyfelszolgalat',
        headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', c.cron_secret),
        body := '{}'::jsonb,
        timeout_milliseconds := 10000)
    from public.support_config c;
exception when others then null;           -- az iras akkor is menjen at, ha a hivas nem sikerul; az idozito potolja
end $$;

create or replace function public.support_event() returns trigger
language plpgsql security definer set search_path = public as $$
declare k text := tg_argv[0];
begin
    if k = 'message' then
        if new.who = 'ai' then return new; end if;
        k := new.who || '_msg';
    elsif k = 'reply' then
        if new.ai then return new; end if;      -- kulon sorban, mert "ai" oszlop csak a forumvalaszokon van
    end if;
    insert into public.support_events (kind, ref) values (k, new.id);
    perform public.support_kick();
    return new;
end $$;

-- uj keres: a szerver allitja be az allapotat, es naponta legfeljebb 10 johet egy tanulotol
create or replace function public.feedback_before() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    if not public.is_admin() and (select count(*) from public.feedback where user_id = new.user_id and created_at > now() - interval '1 day') >= 10 then
        raise exception 'Ma már 10 üzenetet küldtél. A korábbi üzeneteidhez továbbra is írhatsz, újat holnap küldhetsz.';
    end if;
    new.status := 'új'; new.created_at := now();
    new.files := public.support_files(new.files, new.user_id);
    new.ai_state := case when exists (select 1 from public.support_config where last_run is not null) then 'keres' else 'nincs' end;
    return new;
end $$;

drop trigger if exists feedback_before on public.feedback;
create trigger feedback_before before insert on public.feedback for each row execute function public.feedback_before();
drop trigger if exists support_ticket on public.feedback;
create trigger support_ticket after insert on public.feedback for each row execute function public.support_event('ticket');
drop trigger if exists support_message on public.feedback_messages;
create trigger support_message after insert on public.feedback_messages for each row execute function public.support_event('message');
drop trigger if exists support_topic on public.forum_topics;
create trigger support_topic after insert on public.forum_topics for each row execute function public.support_event('topic');
drop trigger if exists support_reply on public.forum_replies;
create trigger support_reply after insert on public.forum_replies for each row execute function public.support_event('reply');

-- ---------- azonosito: minden keres es forumtema kap egy sorszamot, az oldalon es a levelekben LON-1001 alakban latszik ----------
create sequence if not exists public.support_ticket_seq start 1001;
revoke all on sequence public.support_ticket_seq from public, anon, authenticated;
alter table public.feedback add column if not exists ticket_no bigint;
alter table public.forum_topics add column if not exists ticket_no bigint;

-- a szamot mindig a szerver adja, a bekuldott ertek nem szamit
create or replace function public.support_ticket_no() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    new.ticket_no := nextval('public.support_ticket_seq');
    return new;
end $$;
revoke all on function public.support_ticket_no() from public, anon, authenticated;
drop trigger if exists support_ticket_no on public.feedback;
create trigger support_ticket_no before insert on public.feedback for each row execute function public.support_ticket_no();
drop trigger if exists support_ticket_no on public.forum_topics;
create trigger support_ticket_no before insert on public.forum_topics for each row execute function public.support_ticket_no();

-- a korabbiak is kapnak, erkezesi sorrendben
do $$
declare r record;
begin
    for r in select id, created_at, true as fb from public.feedback where ticket_no is null
             union all select id, created_at, false from public.forum_topics where ticket_no is null order by created_at loop
        if r.fb then update public.feedback set ticket_no = nextval('public.support_ticket_seq') where id = r.id;
        else update public.forum_topics set ticket_no = nextval('public.support_ticket_seq') where id = r.id; end if;
    end loop;
end $$;
create unique index if not exists feedback_ticket_no on public.feedback (ticket_no);
create unique index if not exists forum_topics_ticket_no on public.forum_topics (ticket_no);

-- ---------- amit az oldal es az app hiv ----------
-- mukodik-e az AI es a levelkuldes, kezelo-e a belepett felhasznalo, hany keres var emberre, ker-e levelet a forumrol
create or replace function public.support_state() returns jsonb
language sql stable security definer set search_path = public as $$
    select jsonb_build_object('files', true, 'ai', c.last_run is not null, 'mail', c.mail_ready, 'staff', public.is_support(),
        'mail_error', case when public.is_support() then c.mail_error end,
        'open', case when public.is_support() then (select count(*) from public.feedback where status = 'új') else 0 end,
        'forum_mail', not exists (select 1 from public.support_mail_off where user_id = auth.uid()))
    from public.support_config c where auth.uid() is not null
$$;

create or replace function public.support_forum_mail(p_on boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
    if auth.uid() is null then raise exception 'Jelentkezz be.'; end if;
    if p_on then delete from public.support_mail_off where user_id = auth.uid();
    else insert into public.support_mail_off (user_id) values (auth.uid()) on conflict do nothing; end if;
end $$;

-- a kezelok listaja: elol, ami emberre var. p_open = false: a megvalaszoltak es lezartak is
create or replace function public.support_list(p_open boolean default true) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
    if not public.is_support() then raise exception 'Ehhez nincs jogosultságod.'; end if;
    return coalesce((select jsonb_agg(jsonb_build_object('id', f.id, 'ticket_no', f.ticket_no, 'kind', f.kind, 'message', f.message, 'files', f.files, 'page', f.page, 'status', f.status,
            'ai_state', f.ai_state, 'created_at', f.created_at, 'name', coalesce(nullif(p.full_name, ''), 'Névtelen'),
            'email', case when public.is_admin() then p.email end,
            'messages', coalesce((select jsonb_agg(jsonb_build_object('who', m.who, 'body', m.body, 'files', m.files, 'link', m.link, 'created_at', m.created_at,
                    'name', case when m.who = 'staff' then (select full_name from public.profiles where id = m.user_id) end) order by m.created_at, m.id)
                from public.feedback_messages m where m.feedback_id = f.id), '[]'::jsonb)) order by (f.status = 'új') desc, f.created_at desc)
        from (select * from public.feedback where not p_open or status = 'új' order by (status = 'új') desc, created_at desc limit 100) f
        left join public.profiles p on p.id = f.user_id), '[]'::jsonb);
end $$;

-- valasz egy keresre. p_staff: kezelokent valaszol; p_learn: roviden mirol szol, ha az AI legkozelebb hasznalhatja a valaszt
drop function if exists public.support_reply(uuid, text, boolean, text);
create or replace function public.support_reply(p_id uuid, p_body text, p_staff boolean default false, p_learn text default null, p_files jsonb default '[]') returns void
language plpgsql security definer set search_path = public as $$
declare f public.feedback; b text := btrim(coalesce(p_body, ''), E' \n\r\t'); q text := btrim(coalesce(p_learn, ''));
begin
    if auth.uid() is null then raise exception 'Jelentkezz be.'; end if;
    if length(b) not between 1 and 4000 then raise exception 'Az üzenet 1–4000 karakter legyen.'; end if;
    if p_staff and not public.is_support() then raise exception 'Ehhez nincs jogosultságod.'; end if;
    select * into f from public.feedback where id = p_id and (p_staff or user_id = auth.uid()) for update;
    if f.id is null then raise exception 'Ez az üzenet már nem elérhető.'; end if;
    if not p_staff and (select count(*) from public.feedback_messages where user_id = auth.uid() and who = 'user' and created_at > now() - interval '1 day') >= 30 then
        raise exception 'Ma már sok üzenetet írtál. Holnap folytathatod.';
    end if;
    if q <> '' and p_staff and length(q) not between 3 and 200 then raise exception 'A kérdés 3–200 karakter legyen.'; end if;
    insert into public.feedback_messages (feedback_id, user_id, who, body, files)
        values (f.id, auth.uid(), case when p_staff then 'staff' else 'user' end, b, public.support_files(p_files, auth.uid()));
    update public.feedback set status = case when p_staff then 'megválaszolva' else 'új' end,
        ai_state = case when ai_state = 'keres' then 'továbbadta' else ai_state end where id = f.id;
    if p_staff and q <> '' then insert into public.support_kb (question, answer) values (q, b); end if;
end $$;

-- lezaras: a kerdezo a sajatjat ("megoldodott"), a kezelo barmelyiket; ujranyitni a kezelo tud
create or replace function public.support_close(p_id uuid, p_status text default 'kész') returns void
language plpgsql security definer set search_path = public as $$
begin
    if p_status not in ('új', 'kész') or (p_status = 'új' and not public.is_support()) then raise exception 'Ismeretlen művelet.'; end if;
    update public.feedback set status = p_status, ai_state = case when ai_state = 'keres' then 'továbbadta' else ai_state end
    where id = p_id and (user_id = auth.uid() or public.is_support());
end $$;

-- az admin kezeli, ki valaszolhat; e-mail cimmel vesz fel valakit
create or replace function public.support_agents_list() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
    if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;
    return coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'name', coalesce(nullif(p.full_name, ''), p.email), 'email', p.email, 'admin', p.role = 'admin') order by p.role = 'admin' desc, p.full_name)
        from public.profiles p where p.role = 'admin' or exists (select 1 from public.support_agents a where a.user_id = p.id)), '[]'::jsonb);
end $$;

create or replace function public.support_agent_set(p_email text, p_on boolean) returns void
language plpgsql security definer set search_path = public as $$
declare p public.profiles;
begin
    if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;
    select * into p from public.profiles where email = lower(btrim(coalesce(p_email, '')));
    if p.id is null then raise exception 'Ezzel az e-mail címmel nincs regisztrált felhasználó.'; end if;
    if p_on then insert into public.support_agents (user_id) values (p.id) on conflict do nothing;
    else delete from public.support_agents where user_id = p.id; end if;
    if to_regclass('public.activity_log') is not null then
        perform public.log_write('beallitas', case when p_on then 'Válaszadási jog megadva' else 'Válaszadási jog elvéve' end, coalesce(nullif(p.full_name, ''), p.email));
    end if;
end $$;

-- a jovahagyott valaszok listaja; p_delete: ezt elobb torli
create or replace function public.support_kb_list(p_delete uuid default null) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
    if not public.is_support() then raise exception 'Ehhez nincs jogosultságod.'; end if;
    delete from public.support_kb where id = p_delete;
    return coalesce((select jsonb_agg(jsonb_build_object('id', id, 'question', question, 'answer', answer) order by created_at desc) from public.support_kb), '[]'::jsonb);
end $$;

-- ---------- a szerverfuggveny hivja ----------
-- kiveszi az esedekes esemenyeket; ha a feldolgozas elakad, 5 perc mulva ujra sorra kerulnek (legfeljebb 5-szor)
create or replace function public.support_claim(p_limit int default 5) returns setof public.support_events
language sql volatile security definer set search_path = public as $$
    update public.support_events set done_at = now(), error = 'lejárt' where done_at is null and created_at < now() - interval '2 days';
    update public.support_events e set tries = e.tries + 1, next_at = now() + interval '5 minutes'
    where e.id in (select id from public.support_events where done_at is null and next_at <= now() and tries < 5 order by id limit p_limit for update skip locked)
    returning e.*;
$$;

-- kinek mehet level: csak megerositett cimre. p_user = null: minden kezelo
create or replace function public.support_people(p_user uuid default null) returns table (id uuid, email text, name text, forum_mail boolean)
language sql stable security definer set search_path = public as $$
    select p.id, u.email::text, coalesce(p.full_name, ''), not exists (select 1 from public.support_mail_off o where o.user_id = p.id)
    from public.profiles p join auth.users u on u.id = p.id
    where u.email_confirmed_at is not null
      and case when p_user is not null then p.id = p_user
               else p.role = 'admin' or exists (select 1 from public.support_agents a where a.user_id = p.id) end
$$;

revoke all on function public.is_support(), public.support_kick(), public.support_event(), public.feedback_before(), public.support_state(),
    public.support_forum_mail(boolean), public.support_list(boolean), public.support_reply(uuid, text, boolean, text, jsonb), public.support_close(uuid, text),
    public.support_agents_list(), public.support_agent_set(text, boolean), public.support_kb_list(uuid), public.support_claim(int),
    public.support_people(uuid) from public, anon, authenticated;
grant execute on function public.is_support(), public.support_state(), public.support_forum_mail(boolean), public.support_list(boolean),
    public.support_reply(uuid, text, boolean, text, jsonb), public.support_close(uuid, text), public.support_agents_list(),
    public.support_agent_set(text, boolean), public.support_kb_list(uuid) to authenticated;
grant execute on function public.support_claim(int), public.support_people(uuid) to service_role;

-- ---------- idozito: 2 percenkent potolja, ami elsore nem sikerult; orankent megnezi, be van-e mar allitva a levelkuldes ----------
select cron.schedule('londinium-ugyfelszolgalat', '*/2 * * * *', $job$
    select public.support_kick() from public.support_config c
    where c.last_run is null or (not c.mail_ready and c.last_run < now() - interval '1 hour') or exists (select 1 from public.support_events where done_at is null and next_at <= now() and tries < 5)
$job$);
-- naponta egyszer akkor is lefut, ha nincs uj keres: a gazdatlan csatolmanyok torlese miatt
select cron.schedule('londinium-csatolmany-takaritas', '17 3 * * *', $job$ select public.support_kick() $job$);
notify pgrst, 'reload schema';

-- ===== AI-keret es heti level szabalyai (vedelem.sql) =====
-- ---------- AI-keret ----------
-- a havi koltseg osszege (a szerver adja ossze, igy barmennyi felhasznalonal pontos)
create or replace function public.ai_month_cost() returns numeric
language sql stable security definer set search_path = public as $$
    select coalesce(sum(cost_usd), 0) from public.ai_usage where day >= date_trunc('month', current_date)::date
$$;

-- egy AI-hivas elott: ellenorzi a keretet, es rogton le is foglal belole egyet, igy az egyszerre erkezo keresek sem csusznak at.
-- p_total, p_mode_max: napi darabszam (-1 = korlatlan); p_budget: havi plafon dollarban (0 = nincs).
-- Valasz: '' = mehet, kulonben melyik keret fogyott el: 'total', 'mode', 'budget'.
create or replace function public.ai_usage_start(p_user uuid, p_mode text, p_total int, p_mode_max int, p_budget numeric) returns text
language plpgsql security definer set search_path = public as $$
declare u public.ai_usage;
begin
    insert into public.ai_usage (user_id, day) values (p_user, current_date) on conflict (user_id, day) do nothing;
    select * into u from public.ai_usage where user_id = p_user and day = current_date for update;
    if p_total >= 0 and u.calls >= p_total then return 'total'; end if;
    if p_mode_max >= 0 and coalesce((u.modes ->> p_mode)::int, 0) >= p_mode_max then return 'mode'; end if;
    if p_budget > 0 and public.ai_month_cost() >= p_budget then return 'budget'; end if;
    update public.ai_usage set calls = calls + 1,
        modes = modes || jsonb_build_object(p_mode, coalesce((modes ->> p_mode)::int, 0) + 1)
     where user_id = p_user and day = current_date;
    return '';
end $$;

-- a hivas utan: a tenyleges fogyasztas; p_refund: nem tortent AI-hivas (pl. hibas keres), a lefoglalt darab visszajar
create or replace function public.ai_usage_end(p_user uuid, p_day date, p_mode text, p_in bigint, p_out bigint, p_cost numeric, p_refund boolean) returns void
language sql security definer set search_path = public as $$
    update public.ai_usage set in_tok = in_tok + p_in, out_tok = out_tok + p_out, cost_usd = cost_usd + p_cost,
        calls = case when p_refund then greatest(0, calls - 1) else calls end,
        modes = case when not p_refund then modes
                     when coalesce((modes ->> p_mode)::int, 0) <= 1 then modes - p_mode
                     else modes || jsonb_build_object(p_mode, (modes ->> p_mode)::int - 1) end
     where user_id = p_user and day = p_day;
$$;
revoke all on function public.ai_month_cost(), public.ai_usage_start(uuid, text, int, int, numeric),
    public.ai_usage_end(uuid, date, text, bigint, bigint, numeric, boolean) from public, anon, authenticated;
grant execute on function public.ai_month_cost(), public.ai_usage_start(uuid, text, int, int, numeric),
    public.ai_usage_end(uuid, date, text, bigint, bigint, numeric, boolean) to service_role;

-- konyviras ('book') sort csak a szerver nyithat es modosithat; a bongeszo a tobbi keres naplojat irja
drop policy if exists ai_requests_insert on public.ai_requests;
create policy ai_requests_insert on public.ai_requests for insert with check (user_id = auth.uid() and kind <> 'book');
drop policy if exists ai_requests_update on public.ai_requests;
create policy ai_requests_update on public.ai_requests for update
    using ((user_id = auth.uid() or public.is_admin()) and kind <> 'book') with check ((user_id = auth.uid() or public.is_admin()) and kind <> 'book');

-- ---------- heti jelentes: csak annak megy, aki maga kerte ----------
-- confirmed_at: a cimzett a neki kuldott levelben elfogadta
do $$
begin
    if not exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'report_contacts' and column_name = 'confirmed_at') then
        alter table public.report_contacts add column confirmed_at timestamptz;
        update public.report_contacts set confirmed_at = last_sent_at where active;    -- aki mar kapja, annak nem kell ujra elfogadnia
    end if;
end $$;

-- cimenkent egy sor (a cim lenyomataval): mikor kapott felkero levelet, es kert-e, hogy soha tobbet ne irjunk neki.
-- Csak a weekly-report fuggveny latja; a cimzett torlese es ujra felvetele ezt nem nullazza.
create table if not exists public.report_addresses (
    email_hash text primary key,
    invited_at timestamptz,
    invited_by uuid,
    blocked_at timestamptz
);
create index if not exists report_addresses_invited on public.report_addresses (invited_at);
alter table public.report_addresses enable row level security;
revoke all on public.report_addresses from public, anon, authenticated;
grant all on public.report_addresses to service_role;
grant all on public.report_contacts to service_role;

-- a leiratkozo jelszot (unsub_token) a bongeszo nem latja; cimzettet felvehet, torolhet es szuneteltethet; az elfogadast es a kuldes idejet csak a szerver irja
revoke all on public.report_contacts from public, anon, authenticated;
grant delete, select (id, student_id, email, name, relation, active, created_by, created_at, last_sent_at, confirmed_at) on public.report_contacts to authenticated;
grant insert (student_id, email, name, relation, active, created_by), update (name, relation, active) on public.report_contacts to authenticated;

create or replace function public.report_contacts_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    new.name := left(new.name, 80); new.relation := left(new.relation, 20);
    if tg_op = 'INSERT' then
        new.email := lower(new.email); new.created_by := auth.uid();
        perform pg_advisory_xact_lock(hashtext('report:' || new.student_id::text));
        if (select count(*) from public.report_contacts where student_id = new.student_id) >= 4 then
            raise exception 'Egy diákhoz legfeljebb 4 címzett tartozhat.';
        end if;
    end if;
    return new;
end $$;
revoke all on function public.report_contacts_limit() from public, anon, authenticated;
drop trigger if exists report_contacts_limit on public.report_contacts;
create trigger report_contacts_limit before insert or update on public.report_contacts for each row execute function public.report_contacts_limit();

-- egy felkero level engedelye: egy cimre 30 naponta egy, egy felhasznalotol napi 3, osszesen napi 60. Igaz = mehet, es fel is jegyezte.
create or replace function public.report_invite(p_hash text, p_user uuid) returns boolean
language plpgsql security definer set search_path = public as $$
begin
    perform pg_advisory_xact_lock(hashtext('report_invite'));
    if exists (select 1 from public.report_addresses where email_hash = p_hash and (blocked_at is not null or invited_at > now() - interval '30 days'))
       or (select count(*) from public.report_addresses where invited_by = p_user and invited_at > now() - interval '1 day') >= 3
       or (select count(*) from public.report_addresses where invited_at > now() - interval '1 day') >= 60 then return false; end if;
    insert into public.report_addresses (email_hash, invited_at, invited_by) values (p_hash, now(), p_user)
        on conflict (email_hash) do update set invited_at = now(), invited_by = p_user;
    return true;
end $$;
revoke all on function public.report_invite(text, uuid) from public, anon, authenticated;
grant execute on function public.report_invite(text, uuid) to service_role;
notify pgrst, 'reload schema';

-- Londinium: felhasznalok kitiltasa es torlese (Admin > Felhasznalok). Az SQL Editorban egyben lefuttatni (ujrafuttathato).
-- Elotte kell: naplo.sql, vedelem.sql, kapcsolat.sql, bank.sql. A schema.sql is tartalmazza.
--
-- A tiltast maga a belepes kenyszeriti ki (auth.users.banned_until): a kitiltott nem tud belepni, es a mar nyitott
-- belepeseit is toroljuk. Az admin_ fuggvenyek csak adminnak mukodnek, magat es masik admint senki nem tilthat vagy torolhet.

-- a hivo admin-e, es a kivalasztott felhasznalohoz hozzanyulhat-e; visszaadja a nevet a naplohoz
create or replace function public.admin_target(p_user uuid) returns text
language plpgsql stable security definer set search_path = public as $$
declare p public.profiles;
begin
    if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;
    if p_user = auth.uid() then raise exception 'Saját magadat nem tilthatod ki és nem törölheted.'; end if;
    select * into p from public.profiles where id = p_user;
    if p.id is null then raise exception 'Ez a felhasználó már nem létezik.'; end if;
    if p.role = 'admin' then raise exception 'Admint nem lehet kitiltani vagy törölni. Előbb vedd el az admin szerepkörét.'; end if;
    return coalesce(nullif(p.full_name, ''), p.email, '');
end $$;
revoke all on function public.admin_target(uuid) from public, anon, authenticated;

-- ---------- mikor jart itt utoljara, meddig van kitiltva ----------
-- kulon tablaban, hogy egymillio felhasznalonal is indexbol jojjon; a bongeszo nem eri el, csak a lenti fuggvenyek
create table if not exists public.user_status (
    user_id uuid primary key references public.profiles(id) on delete cascade,
    last_seen timestamptz not null default now(),
    banned_until timestamptz
);
alter table public.user_status enable row level security;
revoke all on public.user_status from public, anon, authenticated;
grant all on public.user_status to service_role;
create index if not exists user_status_seen on public.user_status (last_seen desc, user_id desc);
create index if not exists user_status_banned on public.user_status (banned_until) where banned_until is not null;

-- a naplobol frissul (belepes, napi megnyitas, mentesek), felhasznalonkent legfeljebb 5 percenkent
create or replace function public.user_seen() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    if new.user_id is not null then
        insert into public.user_status as s (user_id, last_seen) values (new.user_id, new.at)
        on conflict (user_id) do update set last_seen = excluded.last_seen where s.last_seen < excluded.last_seen - interval '5 minutes';
    end if;
    return new;
end $$;
revoke all on function public.user_seen() from public, anon, authenticated;
drop trigger if exists user_seen on public.activity_log;
create trigger user_seen after insert on public.activity_log for each row execute function public.user_seen();

-- a mar meglevo felhasznalok
insert into public.user_status (user_id, last_seen, banned_until)
    select p.id, greatest(p.created_at, u.last_sign_in_at, (select max(l.at) from public.activity_log l where l.user_id = p.id)), u.banned_until
    from public.profiles p join auth.users u on u.id = p.id
    on conflict (user_id) do nothing;

-- ---------- lista: kereses, szures, rendezes, lapozas ----------
create extension if not exists pg_trgm with schema extensions;
set search_path = public, extensions;
create index if not exists profiles_search on public.profiles using gin (lower(coalesce(full_name, '') || ' ' || coalesce(email, '')) gin_trgm_ops);
reset search_path;
create index if not exists profiles_name on public.profiles ((lower(coalesce(full_name, '')) collate "hu-x-icu"), id);
create index if not exists profiles_new on public.profiles (created_at desc, id desc);
create index if not exists profiles_email on public.profiles (email);
create index if not exists profiles_staff on public.profiles (role) where role <> 'student';

-- a mai nap kezdete magyar ido szerint
create or replace function public.today_start() returns timestamptz
language sql stable as $$ select date_trunc('day', now() at time zone 'Europe/Budapest') at time zone 'Europe/Budapest' $$;

-- egy oldalnyi felhasznalo.
-- p_filter (minden mezoje elhagyhato): q: nev vagy e-mail reszlete; roles, levels: tobb is lehet; teacher: a tanar azonositoja, vagy 'none';
--   banned, today (ma jart itt), fresh (legfeljebb 7 napja regisztralt): true
-- p_sort: 'seen' (legutobb aktiv), 'new' (legujabb), 'name', 'name_desc'. p_after: az elozo oldal utolso soranak "cursor" erteke.
-- count: a talalatok szama, legfeljebb 1000-ig szamolva (1001 = tobb), csak az elso oldalnal.
create or replace function public.admin_users(p_filter jsonb default '{}', p_sort text default 'seen', p_after jsonb default null, p_limit int default 25) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
    v_like text := '%' || replace(replace(replace(replace(lower(trim(coalesce(p_filter ->> 'q', ''))), '\', '\\'), '%', '\%'), '_', '\_'), ' ', '%') || '%';
    v_roles text[] := array(select jsonb_array_elements_text(coalesce(p_filter -> 'roles', '[]')));
    v_levels text[] := array(select jsonb_array_elements_text(coalesce(p_filter -> 'levels', '[]')));
    v_teacher text := coalesce(p_filter ->> 'teacher', '');
    v_from text := 'public.profiles p join public.user_status s on s.user_id = p.id';
    v_where text := 'true'; v_page text := 'true';
    v_key text; v_id text := 'p.id'; v_type text := 'timestamptz'; v_desc boolean := true;
    v_rows jsonb; v_count int;
begin
    if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;

    if p_sort in ('name', 'name_desc') then
        v_key := $q$lower(coalesce(p.full_name, '')) collate "hu-x-icu"$q$; v_type := 'text collate "hu-x-icu"'; v_desc := p_sort = 'name_desc';
    elsif p_sort = 'new' then v_key := 'p.created_at';
    else v_key := 's.last_seen'; v_id := 's.user_id';
    end if;

    if v_like <> '%%' then v_where := v_where || $q$ and lower(coalesce(p.full_name, '') || ' ' || coalesce(p.email, '')) like $1$q$; end if;
    if cardinality(v_roles) > 0 then
        v_where := v_where || ' and p.role = any ($2)' || case when 'student' = any (v_roles) then '' else $q$ and p.role <> 'student'$q$ end;
    end if;
    if cardinality(v_levels) > 0 then v_where := v_where || ' and p.level = any ($3)'; end if;
    if v_teacher = 'none' then v_where := v_where || $q$ and p.teacher_id is null and p.role = 'student'$q$;
    elsif v_teacher <> '' then v_where := v_where || ' and p.teacher_id = $4::uuid'; end if;
    if (p_filter ->> 'banned')::boolean then v_where := v_where || ' and s.banned_until > now()'; end if;
    if (p_filter ->> 'today')::boolean then v_where := v_where || ' and s.last_seen >= public.today_start()'; end if;
    if (p_filter ->> 'fresh')::boolean then v_where := v_where || $q$ and p.created_at >= now() - interval '7 days'$q$; end if;
    if p_after is not null then
        v_page := format($q$(%s, %s) %s (($5 ->> 'key')::%s, ($5 ->> 'id')::uuid)$q$, v_key, v_id, case when v_desc then '<' else '>' end, v_type);
    end if;

    execute format($q$
        select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'full_name', x.full_name, 'email', x.email, 'role', x.role, 'level', x.level,
                'teacher_id', x.teacher_id, 'teacher_name', (select coalesce(nullif(t.full_name, ''), t.email) from public.profiles t where t.id = x.teacher_id),
                'only_assigned', x.only_assigned, 'created_at', x.created_at, 'last_seen', x.last_seen, 'banned_until', x.banned_until,
                'cursor', jsonb_build_object('key', x.sort_key, 'id', x.id)) order by x.sort_key %5$s, x.id %5$s), '[]'::jsonb)
        from (select p.*, s.last_seen, case when s.banned_until > now() then s.banned_until end as banned_until, %1$s as sort_key
              from %2$s where %3$s and %4$s order by %1$s %5$s, %6$s %5$s limit $6) x $q$,
        v_key, v_from, v_where, v_page, case when v_desc then 'desc' else 'asc' end, v_id)
        into v_rows using v_like, v_roles, v_levels, v_teacher, p_after, greatest(1, least(coalesce(p_limit, 25), 100));
    if p_after is null then
        execute format('select count(*) from (select 1 from %s where %s limit 1001) c', v_from, v_where) into v_count using v_like, v_roles, v_levels, v_teacher;
    end if;
    return jsonb_build_object('rows', v_rows, 'count', v_count);
end $$;

-- az Admin oldal feje es fulei: darabszamok, e havi AI-koltseg; pending: jovahagyasra varo, kesz anyagok tipusonkent
create or replace function public.admin_overview() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
    if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;
    return jsonb_build_object(
        'users', (select count(*) from public.profiles),
        'today', (select count(*) from public.user_status where last_seen >= public.today_start()),
        'banned', (select count(*) from public.user_status where banned_until > now()),
        'open', (select count(*) from public.feedback where status = 'új'),
        'pending', (select coalesce(jsonb_object_agg(kind, n), '{}') from (select kind, count(*) n from public.content_items
            where status = 'pending' and kind <> 'exam' and coalesce((data -> 'meta' ->> 'done')::int, 0) >= coalesce((data -> 'meta' ->> 'total')::int, 0) group by kind) k),
        'ai_cost', public.ai_month_cost());
end $$;

-- ---------- kitiltas, torles ----------
-- kitiltas ennyi napra; 0 = a tiltas feloldasa. Visszaadja, meddig tart.
create or replace function public.admin_ban_user(p_user uuid, p_days int, p_reason text default '') returns timestamptz
language plpgsql security definer set search_path = public as $$
declare who text := public.admin_target(p_user); v_until timestamptz;
begin
    if p_days is null or p_days not between 0 and 36500 then raise exception 'Hibás időtartam.'; end if;
    if p_days > 0 then v_until := now() + make_interval(days => p_days); end if;
    update auth.users set banned_until = v_until where id = p_user;
    insert into public.user_status (user_id, banned_until) values (p_user, v_until) on conflict (user_id) do update set banned_until = excluded.banned_until;
    if v_until is not null then delete from auth.sessions where user_id = p_user; end if;
    perform public.log_write('felhasznalo',
        case when v_until is null then 'Kitiltás feloldva' when p_days >= 3650 then 'Felhasználó kitiltva visszavonásig' else 'Felhasználó kitiltva ' || p_days || ' napra' end,
        who, true, null, '#/admin', case when coalesce(p_reason, '') = '' then '{}'::jsonb else jsonb_build_object('indok', left(p_reason, 300)) end);
    return v_until;
end $$;

-- vegleges torles: a belepesi fiok torlese minden sajat adatat viszi (on delete cascade)
create or replace function public.admin_delete_user(p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
declare who text := public.admin_target(p_user);
begin
    delete from auth.users where id = p_user;
    perform public.log_write('felhasznalo', 'Felhasználó törölve', who, true, null, '#/admin');
end $$;

-- kozos muvelet a kijelolt felhasznalokon; vagy mindegyiken sikerul, vagy egyiken sem. Visszaadja, hanyat erintett.
-- p_action: 'level' (p_value: szint), 'teacher' (p_value: a tanar azonositoja, vagy ures), 'ban' (p_value: nap, 0 = feloldas), 'delete'
create or replace function public.admin_users_bulk(p_users uuid[], p_action text, p_value text default '') returns int
language plpgsql security definer set search_path = public as $$
declare u uuid; n int := 0;
begin
    if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;
    if coalesce(cardinality(p_users), 0) not between 1 and 500 then raise exception 'Egyszerre legfeljebb 500 felhasználó jelölhető ki.'; end if;
    if p_action = 'level' then
        update public.profiles set level = p_value where id = any (p_users);
        get diagnostics n = row_count;
    elsif p_action = 'teacher' then
        if p_value <> '' and not exists (select 1 from public.profiles where id = p_value::uuid and role <> 'student') then raise exception 'A kiválasztott tanár már nem tanár.'; end if;
        update public.profiles set teacher_id = nullif(p_value, '')::uuid where id = any (p_users) and role = 'student';
        get diagnostics n = row_count;
    elsif p_action in ('ban', 'delete') then
        foreach u in array p_users loop
            if p_action = 'ban' then perform public.admin_ban_user(u, p_value::int); else perform public.admin_delete_user(u); end if;
            n := n + 1;
        end loop;
    else raise exception 'Ismeretlen művelet.';
    end if;
    return n;
end $$;

-- a belepo oldal kerdezi, belepes nelkul is: meddig van kitiltva ez a cim (null = nincs, vagy nincs ilyen fiok)
create or replace function public.ban_until(p_email text) returns timestamptz
language sql stable security definer set search_path = public as $$
    select s.banned_until from public.profiles p join public.user_status s on s.user_id = p.id where p.email = lower(trim(p_email)) and s.banned_until > now() limit 1
$$;

revoke all on function public.admin_users(jsonb, text, jsonb, int), public.admin_users_bulk(uuid[], text, text), public.admin_overview(), public.admin_ban_user(uuid, int, text), public.admin_delete_user(uuid), public.ban_until(text) from public, anon, authenticated;
grant execute on function public.admin_users(jsonb, text, jsonb, int), public.admin_users_bulk(uuid[], text, text), public.admin_overview(), public.admin_ban_user(uuid, int, text), public.admin_delete_user(uuid) to authenticated;
grant execute on function public.ban_until(text) to anon, authenticated;

-- a kitiltas elott kiadott belepo-jegy meg legfeljebb egy oraig ervenyes: a forumba azzal se irhasson
create or replace function public.stop_banned() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    if exists (select 1 from public.user_status where user_id = auth.uid() and banned_until > now()) then raise exception 'A fiókod ki van tiltva.'; end if;
    return new;
end $$;
revoke all on function public.stop_banned() from public, anon, authenticated;
do $$
declare t text;
begin
    foreach t in array array['forum_topics', 'forum_replies'] loop
        if to_regclass('public.' || t) is not null then
            execute format('drop trigger if exists stop_banned on public.%I', t);
            execute format('create trigger stop_banned before insert or update on public.%I for each row execute function public.stop_banned()', t);
        end if;
    end loop;
end $$;
notify pgrst, 'reload schema';

-- ===== Megnyitott oldalak naplója (oldalnaplo.sql) =====
-- ---------- megnyitott oldalak: minden megnyitás egy sor, csak az admin olvassa, 90 nap után törlődik ----------
create table if not exists public.page_views (
    id bigint generated always as identity primary key,
    at timestamptz not null default now(),
    user_id uuid not null references public.profiles(id) on delete cascade,
    path text not null,                      -- az oldal címe, pl. /book/b1-raven-1
    title text not null default '',          -- az oldal neve, pl. „Könyv: The Raven”
    seconds int not null default 0           -- ennyi ideig használta (háttérben lévő lap és tétlenség nem számít)
);
create index if not exists page_views_at on public.page_views (at desc);
create index if not exists page_views_user on public.page_views (user_id, at desc);
alter table public.page_views enable row level security;
-- közvetlenül senki nem éri el, csak a lenti függvények
revoke all on public.page_views from public, anon, authenticated;
grant all on public.page_views to service_role;

-- a weboldal és az app hívja, amikor a belépett felhasználó megnyit egy oldalt; a sor azonosítóját adja vissza
create or replace function public.page_open(p_path text, p_title text default '') returns bigint
language plpgsql security definer set search_path = public as $$
declare new_id bigint;
begin
    if auth.uid() is null or not exists (select 1 from public.profiles where id = auth.uid()) then return null; end if;
    -- egy felhasználó percenként legfeljebb 60 sort írhat (védelem a teleszemetelés ellen)
    if (select count(*) from public.page_views where user_id = auth.uid() and at > now() - interval '1 minute') >= 60 then return null; end if;
    -- a régi sorok takarítása: kb. minden 200. megnyitáskor, kis adagokban
    if random() < 0.005 then
        delete from public.page_views where id in (select id from public.page_views where at < now() - interval '90 days' order by at limit 5000);
    end if;
    insert into public.page_views (user_id, path, title) values (auth.uid(), left(coalesce(p_path, '/'), 200), left(coalesce(p_title, ''), 200))
    returning id into new_id;
    return new_id;
end $$;
revoke all on function public.page_open(text, text) from public, anon;
grant execute on function public.page_open(text, text) to authenticated;

-- mennyi ideig használta: csak a saját sorát írhatja, és az idő csak nőhet
create or replace function public.page_time(p_id bigint, p_seconds int) returns void
language sql security definer set search_path = public as $$
    update public.page_views set seconds = greatest(seconds, least(p_seconds, extract(epoch from now() - at)::int + 5))
    where id = p_id and user_id = auth.uid()
$$;
revoke all on function public.page_time(bigint, int) from public, anon;
grant execute on function public.page_time(bigint, int) to authenticated;

-- ---------- a teljes napló egy listában: activity_log + page_views, a szerver keres, szűr és lapoz ----------
-- p_filter: days: ennyi napra vissza; user: felhasználó azonosítója; area: terület ('oldal' = megnyitott oldalak); bad: csak hibák; q: keresett szöveg
-- p_before: az előző adag utolsó sorának ideje. Az adag végén az azonos idejű sorok mind bekerülnek, így lapozáskor egy sem marad ki.
-- count: a találatok száma, 1000-ig számolva (1001 = több), csak az első adagnál.
create or replace function public.admin_log(p_filter jsonb default '{}', p_before timestamptz default null, p_limit int default 200) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
    since timestamptz := now() - make_interval(days => least(greatest(coalesce((p_filter ->> 'days')::int, 7), 1), 90));
    who uuid := nullif(p_filter ->> 'user', '')::uuid;
    in_area text := coalesce(p_filter ->> 'area', '');
    bad boolean := coalesce((p_filter ->> 'bad')::boolean, false);
    q text := lower(trim(coalesce(p_filter ->> 'q', '')));
    n int := least(greatest(coalesce(p_limit, 200), 1), 1000);
    found_rows jsonb; found_count int;
begin
    if not public.is_admin() then raise exception 'Ehhez admin jog kell.'; end if;

    with events as (
        (select l.at, l.user_id, l.user_name, l.area, l.action, l.target, l.ok, l.error, l.page, l.details, null::int as seconds
         from public.activity_log l
         where l.at >= since and (p_before is null or l.at < p_before) and (who is null or l.user_id = who)
           and (in_area = '' or l.area = in_area) and (not bad or not l.ok)
           and (q = '' or strpos(lower(concat_ws(' ', l.user_name, l.action, l.target, l.error, l.page)), q) > 0)
         order by l.at desc fetch first n rows with ties)
        union all
        (select v.at, v.user_id, coalesce(nullif(p.full_name, ''), p.email, ''), 'oldal', 'Megnyitotta: ' || coalesce(nullif(v.title, ''), v.path), '', true, null, '#' || v.path, '{}'::jsonb, v.seconds
         from public.page_views v join public.profiles p on p.id = v.user_id
         where v.at >= since and (p_before is null or v.at < p_before) and (who is null or v.user_id = who)
           and in_area in ('', 'oldal') and not bad
           and (q = '' or strpos(lower(concat_ws(' ', p.full_name, p.email, v.title, v.path)), q) > 0)
         order by v.at desc fetch first n rows with ties)
    ), chunk as (select * from events order by at desc fetch first n rows with ties)
    select coalesce(jsonb_agg(to_jsonb(chunk) order by at desc), '[]'::jsonb) into found_rows from chunk;

    if p_before is null then
        select count(*) into found_count from (
            (select 1 from public.activity_log l
             where l.at >= since and (who is null or l.user_id = who) and (in_area = '' or l.area = in_area) and (not bad or not l.ok)
               and (q = '' or strpos(lower(concat_ws(' ', l.user_name, l.action, l.target, l.error, l.page)), q) > 0) limit 1001)
            union all
            (select 1 from public.page_views v join public.profiles p on p.id = v.user_id
             where v.at >= since and (who is null or v.user_id = who) and in_area in ('', 'oldal') and not bad
               and (q = '' or strpos(lower(concat_ws(' ', p.full_name, p.email, v.title, v.path)), q) > 0) limit 1001)
        ) c;
        found_count := least(found_count, 1001);
    end if;
    return jsonb_build_object('rows', found_rows, 'count', found_count, 'more', jsonb_array_length(found_rows) >= n);
end $$;
revoke all on function public.admin_log(jsonb, timestamptz, int) from public, anon;
grant execute on function public.admin_log(jsonb, timestamptz, int) to authenticated;
notify pgrst, 'reload schema';

-- ==================== tanari-kerdesek.sql ====================
-- Londinium: kerdes a rajzolt tanartol („Kerdezek” gomb). Az SQL Editorban egyben lefuttatni (ujrafuttathato).
-- Elotte kell: schema.sql. A valaszt a hyper-processor fuggveny irja (ask_teacher mod), minden mas itt tortenik.
--
-- Egy valasz akkor jar masnak is (AI-hivas nelkul), ha
--   * ugyanarrol a magyarazatrol (topic, page_hash) es ugyanazon a nyelven kerdeztek,
--   * nincs benne szemelyes dolog (owner ures), es
--   * mar segitett valakinek, es legalabb haromszor annyian mondtak jonak, mint rossznak; vagy az admin jovahagyta.
-- A tablakat a bongeszo se olvasni, se irni nem tudja, csak a lenti fuggvenyeken at. A diakok egymasrol semmit nem latnak.
create extension if not exists pg_trgm with schema extensions;

create table if not exists public.teacher_answers (
    id uuid primary key default gen_random_uuid(),
    topic text not null,                    -- melyik magyarazatnal, pl. sum:perf-pres
    topic_title text not null default '',
    lang text not null default 'hu' check (lang in ('hu', 'en')),
    page_hash text not null,                -- a magyarazat szovegenek lenyomata: ha a szoveg valtozik, a regi valasz nem jar tovabb
    question text not null,                 -- a kerdes altalanosan, nev es szemelyes adat nelkul
    norm text not null,                     -- ugyanez osszehasonlitashoz
    asked_norm text,                        -- ahogy a diak eloszor leirta (szemelyes vagy folytato kerdesnel ures)
    answer text not null,
    example text not null default '',
    example_hu text not null default '',
    owner uuid references public.profiles(id) on delete cascade,   -- csak szemelyes kerdesnel: ezt soha senki mas nem kapja meg
    status text not null default 'auto' check (status in ('auto', 'approved', 'hidden')),
    good int not null default 0,
    bad int not null default 0,
    reused int not null default 0,          -- hanyszor sporolt meg AI-hivast
    created_at timestamptz not null default now()
);
alter table public.teacher_answers add column if not exists voice text not null default '';     -- a felolvasott valasz fajlja a „tanar” taroloban
-- a hangot csak a hyper-processor irja; a szemelyes valaszok hangja nem kerul ide
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('tanar', 'tanar', true, 10485760, array['audio/wav'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
create index if not exists teacher_answers_topic on public.teacher_answers (topic, lang);
create index if not exists teacher_answers_new on public.teacher_answers (created_at desc);

-- ki mit kerdezett, es segitett-e a valasz (a fiokkal egyutt torlodik)
create table if not exists public.teacher_asks (
    user_id uuid not null references public.profiles(id) on delete cascade,
    answer_id uuid not null references public.teacher_answers(id) on delete cascade,
    question text not null,
    reused boolean not null default false,
    helped boolean,
    created_at timestamptz not null default now(),
    primary key (user_id, answer_id)
);
create index if not exists teacher_asks_answer on public.teacher_asks (answer_id);

alter table public.teacher_answers enable row level security;
alter table public.teacher_asks enable row level security;
revoke all on public.teacher_answers, public.teacher_asks from public, anon, authenticated;
grant all on public.teacher_answers, public.teacher_asks to service_role;

-- ---------- belso segedek (a bongeszo nem hivhatja) ----------
-- kisbetu, ekezet es irasjel nelkul
create or replace function public.teacher_norm(p text) returns text
language sql immutable set search_path = public as $$
    select trim(regexp_replace(translate(lower(coalesce(p, '')), 'áéíóöőúüű', 'aeiooouuu'), '[^a-z0-9]+', ' ', 'g'))
$$;
-- megkaphatja-e ezt a valaszt ez a diak: ami neki nem segitett, azt nem kapja meg ujra; a sajatjat ertekeles nelkul is
create or replace function public.teacher_servable(a public.teacher_answers, p_user uuid, p_hash text) returns boolean
language sql stable security definer set search_path = public as $$
    select a.status <> 'hidden'
       and not exists (select 1 from public.teacher_asks k where k.answer_id = a.id and k.user_id = p_user and k.helped is false)
       and ((a.status = 'approved' and a.owner is null)
         or (a.page_hash = p_hash and (
                (a.owner is null and a.good > 0 and a.good >= 3 * a.bad)
             or exists (select 1 from public.teacher_asks k where k.answer_id = a.id and k.user_id = p_user))))
$$;
create or replace function public.teacher_answer_json(a public.teacher_answers) returns jsonb
language sql immutable set search_path = public as $$
    select jsonb_build_object('id', a.id, 'question', a.question, 'answer', a.answer, 'example', a.example, 'example_hu', a.example_hu)
$$;
-- feljegyzi, hogy ezt a kesz valaszt kapta
create or replace function public.teacher_reuse(p_id uuid, p_user uuid, p_question text) returns void
language plpgsql security definer set search_path = public as $$
begin
    insert into public.teacher_asks (user_id, answer_id, question, reused) values (p_user, p_id, left(p_question, 400), true) on conflict do nothing;
    update public.teacher_answers set reused = reused + 1 where id = p_id;
end $$;

-- ---------- a diaknak ----------
-- van-e mar jo valasz. Ures kerdesnel a leghasznosabb korabbi kerdeseket adja.
-- Valasz: { hit: a kesz valasz vagy null, similar: [{ id, question }] }. p_followup: elozo valaszra kerdez vissza, ezert a tul rovid kerdes („es miert?”) magaban nem ertheto.
create or replace function public.teacher_find(p_topic text, p_lang text, p_page text, p_question text default '', p_followup boolean default false) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare uid uuid := auth.uid(); q text := public.teacher_norm(left(p_question, 400)); h text := md5(coalesce(p_page, '')); a public.teacher_answers; near jsonb;
begin
    if uid is null then raise exception 'Jelentkezz be.'; end if;
    if q <> '' and not (p_followup and array_length(string_to_array(q, ' '), 1) < 3) then
        select t.* into a from public.teacher_answers t
         where t.topic = p_topic and t.lang = p_lang and (t.norm = q or t.asked_norm = q) and public.teacher_servable(t, uid, h)
         order by (t.status = 'approved') desc, t.good - t.bad desc, t.created_at desc limit 1;
        if a.id is not null then
            perform public.teacher_reuse(a.id, uid, p_question);
            return jsonb_build_object('hit', public.teacher_answer_json(a), 'similar', '[]'::jsonb);
        end if;
    end if;
    select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'question', x.question) order by x.rank desc), '[]'::jsonb) into near from (
        select * from (
            select distinct on (t.norm) t.id, t.question, case when q = '' then (t.reused + t.good)::real else greatest(similarity(t.norm, q), similarity(coalesce(t.asked_norm, ''), q)) end as rank
              from public.teacher_answers t
             where t.topic = p_topic and t.lang = p_lang and t.owner is null and public.teacher_servable(t, uid, h)
             order by t.norm, t.good - t.bad desc) one
         where q = '' or one.rank >= 0.35
         order by one.rank desc limit 3) x;
    return jsonb_build_object('hit', null, 'similar', near);
end $$;

-- a diak egy korabbi kerdesre koppintott: „ezt akartam kerdezni”
create or replace function public.teacher_take(p_id uuid, p_page text, p_question text default '') returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); a public.teacher_answers;
begin
    if uid is null then raise exception 'Jelentkezz be.'; end if;
    select * into a from public.teacher_answers where id = p_id;
    if a.id is null or not public.teacher_servable(a, uid, md5(coalesce(p_page, ''))) then return null; end if;
    perform public.teacher_reuse(a.id, uid, coalesce(nullif(p_question, ''), a.question));
    return public.teacher_answer_json(a);
end $$;

-- segitett-e: csak az ertekelheti, aki megkapta, egyszer szamit, es meggondolhatja magat
create or replace function public.teacher_rate(p_id uuid, p_helped boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
    perform 1 from public.teacher_answers where id = p_id for update;
    update public.teacher_asks set helped = p_helped where answer_id = p_id and user_id = auth.uid();
    if not found then raise exception 'Ezt a választ nem te kaptad.'; end if;
    update public.teacher_answers set
        good = (select count(*) from public.teacher_asks where answer_id = p_id and helped),
        bad = (select count(*) from public.teacher_asks where answer_id = p_id and not helped)
     where id = p_id;
end $$;

-- ---------- a szervernek (hyper-processor): uj AI-valasz mentese ----------
create or replace function public.teacher_answer_save(p_user uuid, p_topic text, p_title text, p_lang text, p_page text, p_asked text, p_question text,
    p_answer text, p_example text, p_example_hu text, p_personal boolean, p_followup boolean) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
    insert into public.teacher_answers (topic, topic_title, lang, page_hash, question, norm, asked_norm, answer, example, example_hu, owner)
    values (p_topic, p_title, p_lang, md5(coalesce(p_page, '')), p_question, public.teacher_norm(p_question),
        case when p_personal or p_followup then null else public.teacher_norm(p_asked) end, p_answer, p_example, p_example_hu, case when p_personal then p_user end)
    returning id into v_id;
    insert into public.teacher_asks (user_id, answer_id, question) values (p_user, v_id, left(p_asked, 400));
    return v_id;
end $$;

-- ---------- az adminnak ----------
-- p_show: 'bad' (volt, akinek nem segitett) | 'new' (meg senki nem ertekelte) | 'shared' (masok is megkapjak) | 'hidden' | 'all'
create or replace function public.teacher_admin_list(p_show text default 'bad', p_q text default '', p_offset int default 0) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare q text := public.teacher_norm(p_q); out jsonb;
begin
    if not public.is_admin() then raise exception 'Ehhez nincs jogosultságod.'; end if;
    with hits as (
        select t.*, (t.owner is null and t.status <> 'hidden' and (t.status = 'approved' or (t.good > 0 and t.good >= 3 * t.bad))) as shared from public.teacher_answers t
    ), f as (
        select * from hits h where (q = '' or h.norm like '%' || q || '%' or public.teacher_norm(h.topic_title) like '%' || q || '%')
           and case p_show when 'bad' then h.bad > 0 and h.status = 'auto' when 'new' then h.good + h.bad = 0 and h.status = 'auto'
                           when 'shared' then h.shared when 'hidden' then h.status = 'hidden' else true end
    )
    select jsonb_build_object('count', (select count(*) from f),
        'asked', (select count(*) from public.teacher_answers), 'saved', (select coalesce(sum(reused), 0) from public.teacher_answers),
        'rows', coalesce((select jsonb_agg(to_jsonb(p) order by p.created_at desc, p.id) from (
            select id, topic, topic_title, lang, question, answer, example, example_hu, status, good, bad, reused, created_at, shared, owner is not null as personal
              from f order by created_at desc, id limit 20 offset greatest(0, p_offset)) p), '[]'::jsonb)) into out;
    return out;
end $$;

-- jovahagyas (javitott szoveggel is), elrejtes, visszaallitas
create or replace function public.teacher_admin_set(p_id uuid, p_status text, p_answer text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
    if not public.is_admin() then raise exception 'Ehhez nincs jogosultságod.'; end if;
    if p_status = 'approved' and exists (select 1 from public.teacher_answers where id = p_id and owner is not null) then
        raise exception 'Ebben személyes adat lehet, ezért más nem kaphatja meg.';
    end if;
    update public.teacher_answers set status = p_status, answer = coalesce(nullif(trim(left(p_answer, 3000)), ''), answer),
        voice = case when coalesce(nullif(trim(left(p_answer, 3000)), ''), answer) = answer then voice else '' end      -- atirt valaszhoz uj hang kell
     where id = p_id;
end $$;

revoke all on function public.teacher_norm(text), public.teacher_servable(public.teacher_answers, uuid, text), public.teacher_answer_json(public.teacher_answers),
    public.teacher_reuse(uuid, uuid, text), public.teacher_find(text, text, text, text, boolean), public.teacher_take(uuid, text, text), public.teacher_rate(uuid, boolean),
    public.teacher_answer_save(uuid, text, text, text, text, text, text, text, text, text, boolean, boolean),
    public.teacher_admin_list(text, text, int), public.teacher_admin_set(uuid, text, text) from public, anon, authenticated;
grant execute on function public.teacher_find(text, text, text, text, boolean), public.teacher_take(uuid, text, text), public.teacher_rate(uuid, boolean),
    public.teacher_admin_list(text, text, int), public.teacher_admin_set(uuid, text, text) to authenticated;
grant execute on function public.teacher_answer_save(uuid, text, text, text, text, text, text, text, text, text, boolean, boolean) to service_role;
notify pgrst, 'reload schema';

-- ===== Csoportok: csomagok és jogkörök (csoportok.sql) =====
-- Londinium: csoportok. Az SQL Editorban egyben lefuttatni (ujrafuttathato). A schema.sql is tartalmazza.
-- Elotte kell: felhasznalok.sql, oldalnaplo.sql, ugyfelszolgalat.sql.
--
-- Egy dolgot egy hely dont el (a minta a PLM: bal oldalt a csoportok, jobb oldalt a kivalasztott csoport faja):
--   package = elofizetesi csomag: mit lat es mit hasznalhat, es mennyi a napi AI-kerete. A parts a tananyag fajanak kulcsai (js/packages.js), pl. 'g:ps', 't:words', '*'.
--             Mindenkinek legalabb egy csomagja van (az adminnak nem kell, o mindent lat); tobb csomag osszeadodik.
--   right   = szerepkor: mit kezelhet. Mindenkinek pontosan egy van: diak, tanar, admin (profiles.role), vagy egy itt felvett szerepkor.
--             A parts a jogok kulcsai (js/rights.js), pl. 'users.ban'; a 'teach' jogtol a tagja egyben tanar is (profiles.role = 'teacher').
-- Az admin mindent megtehet; szerepkort csak admin szerkeszthet es adhat.
create table if not exists public.access_groups (
    id text primary key default replace(gen_random_uuid()::text, '-', ''),
    kind text not null check (kind in ('package', 'right')),
    name text not null check (length(btrim(name)) between 1 and 60),
    parts text[],                               -- null = minden
    legacy jsonb,                               -- regi beallitasbol atvett kivetelek ({"reels": false}): ami a parts-bol megsem jar; az elso menteskor beepul
    ai jsonb not null default '{}'::jsonb,      -- napi AI-keret: tobb csomag kozul a legbokezubb ervenyes
    is_default boolean not null default false,  -- az alapcsomag: aki regisztral, ezt kapja; pontosan egy van
    position int not null default 0,
    created_at timestamptz not null default now(),
    check (kind = 'package' or not is_default)
);
create table if not exists public.group_members (
    user_id uuid not null references public.profiles(id) on delete cascade,
    group_id text not null references public.access_groups(id) on delete cascade,
    created_at timestamptz not null default now(),
    created_by uuid references public.profiles(id) on delete set null,
    primary key (user_id, group_id)
);
create index if not exists group_members_group on public.group_members (group_id, user_id);

-- ---------- mit tehet a belepett felhasznalo ----------
create or replace function public.has_right(p_right text) returns boolean
language sql stable security definer set search_path = public as $$
    select public.is_admin() or exists (select 1 from public.group_members m join public.access_groups g on g.id = m.group_id
        where m.user_id = auth.uid() and g.kind = 'right' and (p_right = any (g.parts) or '*' = any (g.parts)))
$$;
-- van-e barmilyen joga az Adminban
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
    select public.is_admin() or exists (select 1 from public.group_members m join public.access_groups g on g.id = m.group_id
        where m.user_id = auth.uid() and g.kind = 'right' and cardinality(array_remove(g.parts, 'teach')) > 0)
$$;
revoke all on function public.has_right(text), public.is_staff() from public, anon;
grant execute on function public.has_right(text), public.is_staff() to authenticated;

-- olvasas kozvetlenul, iras csak a lenti fuggvenyekkel
alter table public.access_groups enable row level security;
alter table public.group_members enable row level security;
revoke all on public.access_groups, public.group_members from public, anon, authenticated;
grant select on public.access_groups, public.group_members to authenticated;
grant all on public.access_groups, public.group_members to service_role;
drop policy if exists access_groups_select on public.access_groups;
create policy access_groups_select on public.access_groups for select
    using (auth.uid() is not null and (kind = 'package' or (select public.is_staff())));
drop policy if exists group_members_select on public.group_members;
create policy group_members_select on public.group_members for select
    using (user_id = auth.uid() or (select public.has_right('users.view')) or (select public.has_right('groups.give')));

-- ---------- indulas: a regi csomagok atvetele ----------
alter table public.user_settings add column if not exists plan text;      -- a csomagok.sql nelkul is fusson
-- ha eddig nem volt csomag, a "Teljes" lesz az alapcsomag, igy senki nem veszit semmit
do $$
declare d jsonb := (select data from public.app_settings where id = 1);
begin
    if exists (select 1 from public.access_groups where kind = 'package') then return; end if;
    insert into public.access_groups (id, kind, name, parts, legacy, ai, is_default, position)
        select p.v ->> 'id', 'package', left(coalesce(nullif(btrim(p.v ->> 'name'), ''), p.v ->> 'id'), 60), null, coalesce(p.v -> 'modules', '{}'), coalesce(p.v -> 'ai', '{}'), p.v ->> 'id' = d ->> 'default_plan', p.n
        from jsonb_array_elements(case when jsonb_typeof(d -> 'plans') = 'array' then d -> 'plans' else '[]' end) with ordinality p(v, n)
        on conflict (id) do nothing;
    if not exists (select 1 from public.access_groups where kind = 'package') then
        insert into public.access_groups (id, kind, name, parts, is_default) values ('teljes', 'package', 'Teljes', '{*}', true);
    end if;
    insert into public.group_members (user_id, group_id)
        select s.user_id, s.plan from public.user_settings s join public.access_groups g on g.id = s.plan join public.profiles p on p.id = s.user_id where p.role = 'student'
        on conflict do nothing;
end $$;

-- ---------- egyszeri atallas (2027-01-02): a menupontok es az AI-keret csak a csomagbol jon, a jogkor pedig maga a szerepkor ----------
-- Addig a menupontot a szerepkor, a csomag es az egyeni beallitas is allithatta. Itt mindez bekerul a csomagokba, ugy, hogy senki ne veszitsen el semmit.
do $$
declare
    d jsonb := coalesce((select data from public.app_settings where id = 1), '{}');
    v_free text[] := '{f:placement,f:homework,f:forum,f:report}';       -- ezek eddig csomag nelkul is jartak
    v_teacher_ai jsonb := '{"total":200,"chat":100,"word":100,"check_text":40,"exercises":30,"check_sentence":40,"gen_reading":15,"gen_letter":15,"mock_part":15,"gen_book_plan":3,"gen_book_chapter":80,"photo_words":20,"oral_turn":120,"oral_score":15,"hear_speech":30,"mark_writing":30,"grade_writing":30,"mirror":60,"hunglish":20,"self_pack":6,"teach_back":80,"ask_teacher":60,"teacher_voice":60}';
    v_base text; v_id text; r record; n int := 0;
begin
    if exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'access_groups' and column_name = 'for_teachers') then return; end if;
    alter table public.access_groups add column for_teachers boolean not null default false;     -- csomag, amelyet a tanarra valo megkap

    -- a diakok csomagjai: bekerul, ami eddig mindenkinek jart, kikerul, amit a diak szerepkornel elrejtettek, es az AI-keret teljes lesz
    update public.access_groups set
        parts = case when parts is null or '*' = any (parts) then parts else parts || array(select unnest(v_free) except select unnest(parts)) end,
        legacy = nullif(coalesce(legacy, '{}') - '{placement,homework,forum,report}'::text[] || coalesce((select jsonb_object_agg(key, value) from jsonb_each(coalesce(d -> 'modules' -> 'student', '{}')) where value = 'false'), '{}'), '{}'),
        ai = coalesce(d -> 'ai' -> 'roles' -> 'student', '{}') || ai
        where kind = 'package';
    -- ami eddig mindenkinek jart, azt most mindenki tenyleg megkapja; az elso ilyen lesz az alapcsomag
    insert into public.group_members (user_id, group_id) select p.id, g.id from public.profiles p, public.access_groups g where g.is_default and p.role = 'student' on conflict do nothing;
    select id into v_base from public.access_groups where is_default order by position, created_at, id limit 1;
    if v_base is null then
        v_base := 'alap';
        insert into public.access_groups (id, kind, name, parts, ai, is_default) values (v_base, 'package', case when exists (select 1 from public.access_groups where lower(name) = 'alapcsomag') then 'Alapcsomag 2' else 'Alapcsomag' end, v_free, coalesce(d -> 'ai' -> 'roles' -> 'student', '{}'), true);
        insert into public.group_members (user_id, group_id) select p.id, v_base from public.profiles p where p.role = 'student'
            and not exists (select 1 from public.group_members m join public.access_groups g on g.id = m.group_id where m.user_id = p.id and g.kind = 'package');
    end if;
    update public.access_groups set is_default = false where is_default and id <> v_base;

    -- a tanarok csomagja: amit eddig a tanar szerepkor adott
    insert into public.access_groups (kind, name, parts, legacy, ai, for_teachers, position)
        values ('package', case when exists (select 1 from public.access_groups where kind = 'package' and lower(name) = 'tanári') then 'Tanári csomag' else 'Tanári' end, '{*}',
            (select jsonb_object_agg(key, value) from jsonb_each(coalesce(d -> 'modules' -> 'teacher', '{}')) where value = 'false'),
            v_teacher_ai || coalesce(d -> 'ai' -> 'roles' -> 'teacher', '{}'), true, (select max(position) + 1 from public.access_groups)) returning id into v_id;
    insert into public.group_members (user_id, group_id) select id, v_id from public.profiles where role = 'teacher' on conflict do nothing;

    -- akinek egyenileg tobb jart, az kulon csomagban megtartja
    for r in select s.user_id, s.ai, array(select x from jsonb_each(s.modules) e, unnest(case when e.key in ('gramsum', 'course', 'gram') then '{g:basics,t:gram-A1,t:gram-A2,t:gram-B1,t:gram-B2,t:gram-C1}' else array['f:' || e.key] end) x where e.value = 'true' group by x) as parts
        from public.user_settings s join public.profiles p on p.id = s.user_id and p.role <> 'admin' where s.ai <> '{}' or s.modules <> '{}' loop
        if r.ai = '{}' and cardinality(r.parts) = 0 then continue; end if;
        n := n + 1;
        insert into public.access_groups (kind, name, parts, ai, position) values ('package', 'Egyéni ' || n, r.parts, r.ai, (select max(position) + 1 from public.access_groups)) returning id into v_id;
        insert into public.group_members (user_id, group_id) values (r.user_id, v_id);
    end loop;
    update public.user_settings set ai = '{}', modules = '{}' where ai <> '{}' or modules <> '{}';

    -- jogkorbol szerepkor: mindenkinek egy. Akinek tobb volt, annak egy kozos keszul; aki tanar is, annal a szerepkor a tanari munkat is tartalmazza
    for r in select array_agg(user_id) as users, ids, teach from (
            select m.user_id, array_agg(g.id order by g.id) as ids, p.role = 'teacher' as teach from public.group_members m join public.access_groups g on g.id = m.group_id and g.kind = 'right' join public.profiles p on p.id = m.user_id
            where p.role <> 'admin' group by m.user_id, p.role) x where teach or cardinality(ids) > 1 group by ids, teach loop
        insert into public.access_groups (kind, name, parts, position)
            select 'right', left(string_agg(name, ' + ' order by position, id), 50) || case when r.teach then ' (tanár)' else '' end,
                array(select distinct unnest(parts) from public.access_groups where id = any (r.ids) union select 'teach' where r.teach), max(position) from public.access_groups where id = any (r.ids) returning id into v_id;
        delete from public.group_members where user_id = any (r.users) and group_id = any (r.ids);
        insert into public.group_members (user_id, group_id) select unnest(r.users), v_id;
    end loop;
    delete from public.group_members m using public.access_groups g, public.profiles p where g.id = m.group_id and g.kind = 'right' and p.id = m.user_id and p.role = 'admin';
end $$;
create unique index if not exists access_groups_one_default on public.access_groups (is_default) where is_default;
create unique index if not exists access_groups_one_teacher on public.access_groups (for_teachers) where for_teachers;

-- ---------- ar, idotartam, lejarat; az admin csomagja ----------
-- Az idotartam nem kulon csomag: ugyanaz a csomag tobb idore is kiadhato. Az idotartam jele a hetek szama: 1, 2, 3, 4 (havi), 13 (negyedev), 26 (fel ev), 52 (ev).
-- access_groups.prices: { idotartam: forint }; ami hianyzik belole, az annal a csomagnal nem valaszthato. Egyelore minden 0, fizetes meg nincs.
-- Az elofizetes a tagsag sora: weeks = mennyi idore kapta (null = nem jar le), expires_at = meddig szol, renews = rendszeres, azaz a vegen magatol megujul ugyanannyi idore. Kulonben egyszeri, es lejar.
-- Az alapcsomag is olyan, mint a tobbi: ara es idotartama van, de amig fizetes nincs, aki regisztral, lejarat nelkul kapja (profile_packages); ha majd fizetni kell erte, ott kell elinditani.
-- A tanarok es az admin csomagja soha nem jar le. A lejart tagsag azonnal hatastalan; aki igy csomag nelkul marad, annak az alapcsomag jar.
do $$
declare v_id text;
begin
    if exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'access_groups' and column_name = 'for_admins') then return; end if;
    alter table public.access_groups add column for_admins boolean not null default false;
    alter table public.group_members add column expires_at timestamptz, add column renews boolean not null default false;
    update public.access_groups set name = 'Tanár' where for_teachers and name in ('Tanári', 'Tanári csomag') and not exists (select 1 from public.access_groups where kind = 'package' and lower(name) = 'tanár');
    insert into public.access_groups (kind, name, parts, ai, for_admins, position)
        values ('package', case when exists (select 1 from public.access_groups where kind = 'package' and lower(name) = 'admin') then 'Admin csomag' else 'Admin' end, '{*}', '{"total":-1}', true, (select max(position) + 1 from public.access_groups)) returning id into v_id;
    insert into public.group_members (user_id, group_id) select id, v_id from public.profiles where role = 'admin' on conflict do nothing;
end $$;
-- az idotartamok hossza (a negyedev, a fel ev es az ev naptar szerint), neve, kezdo arai; az ujat ide, a js/packages.js TERMS listajaba es a lenti ellenorzesbe kell felvenni
create or replace function public.term_time(p_weeks int) returns interval language sql immutable as $$ select case p_weeks when 13 then interval '3 months' when 26 then interval '6 months' when 52 then interval '1 year' else make_interval(days => p_weeks * 7) end $$;
create or replace function public.term_name(p_weeks int) returns text language sql immutable as $$ select case p_weeks when 13 then 'negyedév' when 26 then 'fél év' when 52 then '1 év' else p_weeks || ' hét' end $$;
create or replace function public.term_prices() returns jsonb language sql immutable as $$ select '{"1":0,"2":0,"3":0,"4":0,"13":0,"26":0,"52":0}'::jsonb $$;
-- egyszer fut le: ket kesz csomag (kicsi es nagy), mindketto barmelyik idotartamra adhato. Ahol meg negy kulon hetes csomag van, abbol lesz a ketto:
-- az 1 hetesbol a kicsi a mostani pipaival, a 4 hetesbol a nagy; a 2 es 3 hetes tagjai a nagyba kerulnek a lejaratukkal egyutt. A regi tartalom a naploban megmarad.
do $$
declare pack record; v_big text; v_old boolean := exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'access_groups' and column_name = 'weeks');
begin
    if exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'access_groups' and column_name = 'prices') then return; end if;
    alter table public.access_groups add column prices jsonb not null default '{"1":0,"2":0,"3":0,"4":0}';
    alter table public.group_members add column weeks int check (weeks between 1 and 4);
    if v_old then
        update public.group_members m set weeks = g.weeks from public.access_groups g where g.id = m.group_id and m.expires_at is not null;
        update public.access_groups set prices = prices || jsonb_build_object(coalesce(weeks, 4)::text, price) where kind = 'package';
        for pack in select * from public.access_groups where kind = 'package' and not is_default and not for_teachers and not for_admins and weeks is not null
                and name = weeks || ' hetes' || case when weeks = 4 then ' (havi)' else '' end order by weeks desc loop
            perform public.log_write('csoport', 'Csomag átalakítva időtartamra', pack.name, true, null, '#/groups', to_jsonb(pack));
            if pack.weeks = 4 and not exists (select 1 from public.access_groups where kind = 'package' and lower(name) = 'nagy csomag') then
                update public.access_groups set name = 'Nagy csomag', parts = '{*}', legacy = null where id = pack.id;
                v_big := pack.id;
            elsif pack.weeks = 1 and not exists (select 1 from public.access_groups where kind = 'package' and lower(name) = 'kis csomag') then
                update public.access_groups set name = 'Kis csomag' where id = pack.id;
            elsif pack.weeks in (2, 3) and v_big is not null then
                insert into public.group_members as m (user_id, group_id, created_by, weeks, expires_at, renews) select user_id, v_big, created_by, weeks, expires_at, renews from public.group_members where group_id = pack.id
                    on conflict (user_id, group_id) do update set weeks = excluded.weeks, expires_at = excluded.expires_at, renews = excluded.renews where not m.renews and (excluded.renews or excluded.expires_at > m.expires_at);
                delete from public.access_groups where id = pack.id;
            end if;
        end loop;
        alter table public.access_groups drop column weeks, drop column price;
    else
        insert into public.access_groups (kind, name, parts, legacy, ai, position)
            select 'package', n.name, b.parts, b.legacy, b.ai, (select max(position) from public.access_groups) + n.nr
            from (values (1, 'Kis csomag'), (2, 'Nagy csomag')) n(nr, name), public.access_groups b where b.is_default and not exists (select 1 from public.access_groups x where x.kind = 'package' and lower(x.name) = lower(n.name));
    end if;
end $$;
-- egyszer fut le: a negyedeves, a feleves es az eves idotartam minden csomaghoz
do $$
begin
    if exists (select 1 from pg_constraint where conname = 'group_members_term') then return; end if;
    alter table public.group_members drop constraint if exists group_members_weeks_check;
    alter table public.group_members add constraint group_members_term check (weeks in (1, 2, 3, 4, 13, 26, 52));
    alter table public.access_groups alter column prices set default public.term_prices();
    update public.access_groups set prices = public.term_prices() || prices;
end $$;
create unique index if not exists access_groups_one_admin on public.access_groups (for_admins) where for_admins;
create index if not exists group_members_expires on public.group_members (expires_at) where expires_at is not null;
create or replace function public.still_valid(p_until timestamptz, p_renews boolean) returns boolean language sql stable as $$ select p_until is null or p_renews or p_until > now() $$;

-- ---------- mindenkinek van csomagja ----------
-- akinek a felsoroltak kozul nincs egy sem, az alapcsomagot kapja
create or replace function public.packages_ensure(p_users uuid[]) returns void
language sql security definer set search_path = public as $$
    insert into public.group_members (user_id, group_id)
        select p.id, b.id from public.profiles p, public.access_groups b where p.id = any (p_users) and p.role <> 'admin' and b.is_default
            and not exists (select 1 from public.group_members m join public.access_groups g on g.id = m.group_id where m.user_id = p.id and g.kind = 'package' and public.still_valid(m.expires_at, m.renews))
        on conflict do nothing
$$;
-- regisztraciokor es szerepkor-valtaskor: uj tag -> alapcsomag; aki tanar lesz, a tanarok csomagjat is megkapja, aki mar nem az, attol elkerul
create or replace function public.profile_packages() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    if tg_op = 'UPDATE' and new.role = old.role then return null; end if;
    if new.role = 'teacher' then insert into public.group_members (user_id, group_id) select new.id, id from public.access_groups where for_teachers on conflict do nothing;
    elsif new.role = 'admin' then insert into public.group_members (user_id, group_id) select new.id, id from public.access_groups where for_admins on conflict do nothing; end if;
    if tg_op = 'UPDATE' and old.role = 'admin' then delete from public.group_members m using public.access_groups g where m.user_id = new.id and g.id = m.group_id and g.for_admins; end if;
    if tg_op = 'UPDATE' and old.role = 'teacher' and new.role = 'student' then delete from public.group_members m using public.access_groups g where m.user_id = new.id and g.id = m.group_id and g.for_teachers and not g.is_default; end if;
    perform public.packages_ensure(array[new.id]);
    return null;
end $$;
drop trigger if exists profile_packages on public.profiles;
create trigger profile_packages after insert or update of role on public.profiles for each row execute function public.profile_packages();
-- A tanarok es az admin csomagja csak a szerepkorrel jar, azt pedig csak admin adhatja (role_apply). Regisztralni csak diakkent lehet (handle_new_user).
-- Itt igazitjuk a tagokat a szerepkorokhoz: aki nem tanar, attol a tanarok csomagja elkerul, a tanarok megkapjak.
create or replace function public.packages_by_role() returns void
language plpgsql security definer set search_path = public as $$
declare v_users uuid[];
begin
    insert into public.access_groups (kind, name, parts, for_teachers, position)
        select 'package', case when exists (select 1 from public.access_groups where kind = 'package' and lower(name) = 'tanár') then 'Tanárok csomagja' else 'Tanár' end, '{*}', true, max(position) + 1
        from public.access_groups having not bool_or(for_teachers);
    with gone as (delete from public.group_members m using public.access_groups g, public.profiles p
        where g.id = m.group_id and p.id = m.user_id and g.for_teachers and not g.is_default and p.role <> 'teacher' returning m.user_id)
        select array_agg(user_id) into v_users from gone;
    perform public.packages_ensure(v_users);
    insert into public.group_members (user_id, group_id) select p.id, g.id from public.profiles p, public.access_groups g where p.role = 'teacher' and g.for_teachers on conflict do nothing;
end $$;
select public.packages_by_role();
-- orankent: a rendszeres elofizetes megujul, a lejart egyszeri megszunik; aki csomag nelkul maradna, az alapcsomagba kerul. A haladashoz nem nyul.
create or replace function public.packages_expire() returns int
language plpgsql security definer set search_path = public as $$
declare r record; n int := 0;
begin
    for r in with again as (update public.group_members m set expires_at = (select min(x) from generate_series(1, 1000) k, lateral (select m.expires_at + k * public.term_time(m.weeks) as x) s where x > now())
            from public.access_groups g where g.id = m.group_id and m.renews and m.expires_at <= now() and m.weeks is not null returning m.user_id, g.id, g.name)
        select name, array_agg(user_id) as users from again group by id, name loop
        perform public.log_write('csoport', 'Megújult: ' || r.name || ' (' || cardinality(r.users) || ' felhasználó)', r.name, true, null, '#/groups', jsonb_build_object('felhasznalok', to_jsonb(r.users)));
    end loop;
    for r in with gone as (delete from public.group_members m using public.access_groups g where g.id = m.group_id and m.expires_at <= now() and not m.renews returning m.user_id, g.id, g.name)
        select name, array_agg(user_id) as users from gone group by id, name loop
        perform public.packages_ensure(r.users);
        perform public.log_write('csoport', 'Lejárt: ' || r.name || ' (' || cardinality(r.users) || ' felhasználó)', r.name, true, null, '#/groups', jsonb_build_object('felhasznalok', to_jsonb(r.users)));
        n := n + cardinality(r.users);
    end loop;
    return n;
end $$;
select cron.schedule('londinium-csomag-lejarat', '7 * * * *', $job$ select public.packages_expire() $job$);
revoke all on function public.packages_ensure(uuid[]), public.profile_packages(), public.packages_expire(), public.packages_by_role() from public, anon, authenticated;

-- ---------- csoportok kezelese ----------
-- szabad-e ehhez a fajtahoz nyulni: szerepkorhoz csak admin, kulonben barki joggal nagyobb jogot adhatna maganak
create or replace function public.group_check(p_kind text, p_right text) returns void
language plpgsql stable security definer set search_path = public as $$
begin
    if p_kind = 'right' and not public.is_admin() then raise exception 'Szerepkört csak admin kezelhet.'; end if;
    if not public.has_right(p_right) then raise exception 'Ehhez nincs jogod.'; end if;
end $$;
revoke all on function public.group_check(text, text) from public, anon, authenticated;

-- minden csoport a tagok szamaval
create or replace function public.group_list() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
    if not (public.has_right('groups.give') or public.has_right('groups.edit') or public.has_right('users.view')) then raise exception 'Ehhez nincs jogod.'; end if;
    return coalesce((select jsonb_agg(to_jsonb(g) || jsonb_build_object('members', coalesce(c.n, 0)) order by g.position, g.created_at, g.name)
        from public.access_groups g left join (select group_id, count(*) n from public.group_members where public.still_valid(expires_at, renews) group by group_id) c on c.group_id = g.id), '[]'::jsonb);
end $$;

-- szerepkor beallitasa: diak, tanar, admin, vagy egy felvett szerepkor azonositoja. Mindenkinek pontosan egy van, ezert az elozo megszunik.
create or replace function public.role_apply(p_users uuid[], p_role text) returns int
language plpgsql security definer set search_path = public as $$
declare g public.access_groups; v_role text := p_role; n int;
begin
    if not public.is_admin() then raise exception 'Szerepkört csak admin adhat.'; end if;
    if auth.uid() = any (p_users) then raise exception 'A saját szerepkörödet nem változtathatod meg.'; end if;
    if p_role is null or p_role not in ('student', 'teacher', 'admin') then
        select * into g from public.access_groups where id = p_role and kind = 'right';
        if g.id is null then raise exception 'Ez a szerepkör már nem létezik.'; end if;
        v_role := case when 'teach' = any (g.parts) then 'teacher' else 'student' end;
    end if;
    delete from public.group_members m using public.access_groups x where x.id = m.group_id and x.kind = 'right' and m.user_id = any (p_users) and m.group_id is distinct from g.id;
    perform set_config('lp.claim', 'on', true);
    update public.profiles set role = v_role where id = any (p_users) and role <> v_role;
    if g.id is not null then
        insert into public.group_members (user_id, group_id, created_by) select id, g.id, auth.uid() from public.profiles where id = any (p_users) on conflict do nothing;
    end if;
    select count(*) into n from public.profiles where id = any (p_users);
    return n;
end $$;
revoke all on function public.role_apply(uuid[], text) from public, anon, authenticated;

-- uj csoport (id nelkul) vagy mentes; visszaadja az azonositot
create or replace function public.group_save(p_group jsonb) returns text
language plpgsql security definer set search_path = public as $$
declare
    v_id text := nullif(p_group ->> 'id', '');
    v_kind text := p_group ->> 'kind';
    v_name text := btrim(coalesce(p_group ->> 'name', ''));
    v_parts text[] := array(select distinct jsonb_array_elements_text(coalesce(p_group -> 'parts', '[]')) order by 1);
    v_default boolean := coalesce((p_group ->> 'is_default')::boolean, false);
    v_prices jsonb := p_group -> 'prices';       -- hianyzik: a regi ar marad
    old public.access_groups;
begin
    if v_id is not null then
        select * into old from public.access_groups where id = v_id for update;
        if old.id is null then raise exception 'Ez a csoport már nem létezik.'; end if;
        v_kind := old.kind;
    end if;
    if v_kind is null or v_kind not in ('package', 'right') then raise exception 'Hibás csoportfajta.'; end if;
    perform public.group_check(v_kind, 'groups.edit');
    if old.for_admins then raise exception 'Az admin csomagja nem módosítható: az admin mindig mindent lát.'; end if;
    if v_kind = 'right' then v_default := false; v_prices := null; end if;
    v_prices := case when v_prices is null then coalesce(old.prices, public.term_prices()) else coalesce((select jsonb_object_agg(key, value::int) from jsonb_each_text(v_prices) where public.term_prices() ? key and value is not null), '{}') end;
    if exists (select 1 from jsonb_each_text(v_prices) where value::int not between 0 and 1000000) then raise exception 'Az ár 0 és 1 000 000 Ft között lehet.'; end if;
    if length(v_name) not between 1 and 60 then raise exception 'A név 1–60 karakter legyen.'; end if;
    if cardinality(v_parts) > 500 then raise exception 'Túl sok elem.'; end if;
    if (v_kind = 'right' and lower(v_name) in ('diák', 'tanár', 'admin')) or exists (select 1 from public.access_groups where kind = v_kind and lower(name) = lower(v_name) and id is distinct from v_id) then raise exception 'Már van ilyen nevű csoport.'; end if;
    if old.is_default and not v_default then raise exception 'Alapcsomag mindig kell. Ha másik legyen az, azt jelöld be annál a csomagnál.'; end if;
    if v_default and old.for_teachers and not old.is_default then raise exception 'A tanárok csomagja nem lehet alapcsomag, mert azt minden új felhasználó megkapja.'; end if;
    -- alapcsomag egyszerre csak egy lehet: az uj jeloles leveszi a regit
    if v_default then update public.access_groups set is_default = false where is_default and id is distinct from v_id; end if;
    if v_id is null then
        insert into public.access_groups (kind, name, parts, ai, is_default, prices, position)
            values (v_kind, v_name, v_parts, coalesce(p_group -> 'ai', '{}'), v_default, v_prices, (select coalesce(max(position), 0) + 1 from public.access_groups)) returning id into v_id;
    else
        update public.access_groups set name = v_name, parts = v_parts, legacy = null, ai = coalesce(p_group -> 'ai', '{}'), is_default = v_default, prices = v_prices where id = v_id;
        -- a szerepkorbe be- vagy kikerult a tanari munka: a tagjai is tanarok lesznek, vagy mar nem azok
        if v_kind = 'right' and ('teach' = any (v_parts)) <> ('teach' = any (old.parts)) then
            perform set_config('lp.claim', 'on', true);
            update public.profiles set role = case when 'teach' = any (v_parts) then 'teacher' else 'student' end where role <> 'admin' and id in (select user_id from public.group_members where group_id = v_id);
        end if;
    end if;
    perform public.log_write('csoport', case when old.id is null then 'Csoport létrehozva' else 'Csoport módosítva' end, v_name, true, null, '#/groups',
        jsonb_build_object('elotte', case when old.id is not null then to_jsonb(old) end, 'utana', (select to_jsonb(g) from public.access_groups g where g.id = v_id)));
    return v_id;
end $$;

-- torles: a csomag tagjai, ha mas csomagjuk nincs, az alapcsomagba kerulnek; a szerepkor tagja diak marad, vagy tanar, ha tanari munkat is vegzett
create or replace function public.group_delete(p_id text) returns void
language plpgsql security definer set search_path = public as $$
declare g public.access_groups; v_users uuid[];
begin
    select * into g from public.access_groups where id = p_id;
    if g.id is null then return; end if;
    perform public.group_check(g.kind, 'groups.edit');
    if g.for_admins or g.for_teachers then raise exception 'A tanárok és az admin csomagja nem törölhető.'; end if;
    if g.is_default then raise exception 'Az alapcsomag nem törölhető. Előbb jelölj ki másikat alapcsomagnak.'; end if;
    v_users := array(select user_id from public.group_members where group_id = p_id);
    delete from public.access_groups where id = p_id;
    if g.kind = 'package' then perform public.packages_ensure(v_users); end if;
    perform public.log_write('csoport', 'Csoport törölve', g.name, true, null, '#/groups', to_jsonb(g) || jsonb_build_object('tagok', cardinality(v_users)));
end $$;

-- jo-e a kiadas modja es az idotartam
create or replace function public.term_check(p_prices jsonb, p_mode text, p_weeks int) returns void
language plpgsql immutable set search_path = public as $$
begin
    if p_mode not in ('once', 'renew', 'extend') then raise exception 'Ismeretlen előfizetési mód.'; end if;
    if not p_prices ? p_weeks::text then raise exception 'Ez az időtartam ennél a csomagnál nem választható.'; end if;
end $$;
revoke all on function public.term_check(jsonb, text, int) from public, anon, authenticated;

-- csomag adasa vagy elvetele (barkinek, aki nem admin); szerepkornel: ez legyen a szerepkore, elvetelkor sima diak vagy tanar lesz.
-- p_weeks: mennyi idore (1, 2, 3, 4, 13, 26, 52); p_mode: 'once' = egyszeri, 'renew' = rendszeres, 'extend' = ennyi hettel hosszabb. Ha mar megvan neki, p_weeks nelkul a sajat idotartama marad.
-- p_mode nelkul a csomag nem jar le.
-- Visszaadja, hanynal valtozott.
drop function if exists public.group_set(uuid[], text, boolean), public.group_set(uuid[], text, boolean, text);
create or replace function public.group_set(p_users uuid[], p_group text, p_on boolean, p_mode text default null, p_weeks int default null) returns int
language plpgsql security definer set search_path = public as $$
declare g public.access_groups; n int; who text; v_time interval := public.term_time(p_weeks);
begin
    select * into g from public.access_groups where id = p_group;
    if g.id is null then raise exception 'Ez a csoport már nem létezik.'; end if;
    perform public.group_check(g.kind, 'groups.give');
    if g.for_admins or g.for_teachers then raise exception 'Ez a csomag a szerepkörrel jár: az kapja meg, akit az admin tanárrá vagy adminná tesz.'; end if;
    if p_mode is not null and g.kind <> 'package' then raise exception 'A szerepkörnek nincs időtartama.'; end if;
    perform public.term_check(g.prices, p_mode, p_weeks);
    if coalesce(cardinality(p_users), 0) not between 1 and 500 then raise exception 'Egyszerre legfeljebb 500 felhasználó jelölhető ki.'; end if;
    if p_on and p_mode is not null and p_weeks is null and exists (select 1 from unnest(p_users) u where not exists (select 1 from public.group_members m where m.user_id = u and m.group_id = g.id and m.weeks is not null)) then
        raise exception 'Válaszd ki, mennyi időre adod.';
    end if;
    p_users := array(select p.id from public.profiles p where p.id = any (p_users) and p.role <> 'admin'
        and (p_on and p_mode is not null or p_on <> exists (select 1 from public.group_members m where m.user_id = p.id and m.group_id = g.id and public.still_valid(m.expires_at, m.renews))));
    n := cardinality(p_users);
    if n = 0 then return 0; end if;
    if g.kind = 'right' then perform public.role_apply(p_users, case when p_on then g.id when 'teach' = any (g.parts) then 'teacher' else 'student' end);
    elsif p_on then
        insert into public.group_members as m (user_id, group_id, created_by, weeks, expires_at, renews)
            select unnest(p_users), g.id, auth.uid(), case when p_mode is not null then p_weeks end, case when p_mode is not null then now() + v_time end, coalesce(p_mode = 'renew', false)
            on conflict (user_id, group_id) do update set created_by = excluded.created_by,
                weeks = case when p_mode = 'extend' then coalesce(m.weeks, p_weeks) when p_mode is not null then coalesce(p_weeks, m.weeks) end,
                renews = case when p_mode = 'extend' then m.renews else excluded.renews end,
                expires_at = case when p_mode is null then null
                    when p_mode = 'extend' then greatest(m.expires_at, now()) + coalesce(v_time, public.term_time(m.weeks))
                    else greatest(m.expires_at, now() + coalesce(v_time, case when not public.still_valid(m.expires_at, m.renews) then public.term_time(m.weeks) end)) end;
    else
        if g.is_default and exists (select 1 from unnest(p_users) u where not exists (select 1 from public.group_members m join public.access_groups x on x.id = m.group_id where m.user_id = u and x.kind = 'package' and x.id <> g.id and public.still_valid(m.expires_at, m.renews))) then
            raise exception 'Legalább egy csomagja mindenkinek kell, hogy legyen. Előbb adj neki másikat, utána vedd el ezt.';
        end if;
        delete from public.group_members where group_id = g.id and user_id = any (p_users);
        perform public.packages_ensure(p_users);
    end if;
    select string_agg(coalesce(nullif(full_name, ''), email), ', ') into who from (select full_name, email from public.profiles where id = any (p_users) limit 5) x;
    perform public.log_write('csoport', case when p_on then 'Megkapta: ' else 'Elvéve: ' end || g.name
        || case when p_on and p_mode is not null then coalesce(', ' || public.term_name(p_weeks), '') || case p_mode when 'renew' then ', rendszeres' when 'extend' then ', hosszabbítás' else ', egyszeri' end else '' end
        || case when n > 1 then ' (' || n || ' felhasználó)' else '' end, who, true, null, '#/groups', jsonb_build_object('csoport', g.id, 'felhasznalok', to_jsonb(p_users)));
    return n;
end $$;

-- a csomagot minden mostani diak megkapja (pl. mielott az alapcsomag szukul)
drop function if exists public.group_give_all(text);
create or replace function public.group_give_all(p_group text, p_mode text default null, p_weeks int default null) returns int
language plpgsql security definer set search_path = public as $$
declare g public.access_groups; n int;
begin
    select * into g from public.access_groups where id = p_group and kind = 'package' and not for_admins and not for_teachers;
    if g.id is null then raise exception 'Ez a csomag már nem létezik.'; end if;
    perform public.group_check(g.kind, 'groups.give');
    if (p_mode is null) <> (p_weeks is null) or p_mode = 'extend' then raise exception 'Válaszd ki, mennyi időre adod.'; end if;
    perform public.term_check(g.prices, p_mode, p_weeks);
    insert into public.group_members (user_id, group_id, created_by, weeks, expires_at, renews) select id, g.id, auth.uid(), p_weeks, now() + public.term_time(p_weeks), coalesce(p_mode = 'renew', false) from public.profiles where role = 'student'
        on conflict (user_id, group_id) do update set weeks = excluded.weeks, expires_at = excluded.expires_at, renews = excluded.renews where not public.still_valid(group_members.expires_at, group_members.renews);
    get diagnostics n = row_count;
    perform public.log_write('csoport', 'Minden mostani diák megkapta: ' || g.name || ' (' || n || ' felhasználó)', g.name, true, null, '#/groups');
    return n;
end $$;

-- a csoport tagjai nevsorban; ha van keresett szoveg, mindenki, aki kaphatja, es has = benne van-e. p_after: az utolso sor cursor-a
create or replace function public.group_users(p_group text, p_q text default '', p_after jsonb default null, p_limit int default 25) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
    g public.access_groups;
    v_like text := '%' || replace(replace(replace(replace(lower(trim(coalesce(p_q, ''))), '\', '\\'), '%', '\%'), '_', '\_'), ' ', '%') || '%';
    v_rows jsonb;
begin
    select * into g from public.access_groups where id = p_group;
    if g.id is null then raise exception 'Ez a csoport már nem létezik.'; end if;
    perform public.group_check(g.kind, 'groups.give');
    select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'full_name', x.full_name, 'email', x.email, 'role', x.role, 'level', x.level, 'has', x.has, 'expires_at', x.expires_at, 'renews', x.renews,
            'cursor', jsonb_build_object('key', x.key, 'id', x.id)) order by x.key collate "hu-x-icu", x.id), '[]') into v_rows
    from (select p.id, p.full_name, p.email, p.role, p.level, lower(coalesce(p.full_name, '')) as key, m.user_id is not null as has, m.expires_at, m.renews
          from public.profiles p left join public.group_members m on m.user_id = p.id and m.group_id = g.id and public.still_valid(m.expires_at, m.renews)
          where (case when v_like = '%%' then m.user_id is not null else lower(coalesce(p.full_name, '') || ' ' || coalesce(p.email, '')) like v_like end)
            and p.role <> 'admin'
            and (p_after is null or ((lower(coalesce(p.full_name, '')) collate "hu-x-icu"), p.id) > ((p_after ->> 'key') collate "hu-x-icu", (p_after ->> 'id')::uuid))
          order by lower(coalesce(p.full_name, '')) collate "hu-x-icu", p.id limit greatest(1, least(coalesce(p_limit, 25), 100))) x;
    return v_rows;
end $$;
revoke all on function public.group_list(), public.group_save(jsonb), public.group_delete(text), public.group_set(uuid[], text, boolean, text, int), public.group_give_all(text, text, int), public.group_users(text, text, jsonb, int) from public, anon;
grant execute on function public.group_list(), public.group_save(jsonb), public.group_delete(text), public.group_set(uuid[], text, boolean, text, int), public.group_give_all(text, text, int), public.group_users(text, text, jsonb, int) to authenticated;

-- ---------- telefonszam: nem kotelezo, kulon tablaban, mert a profiles egy reszet mas is lathatja ----------
create table if not exists public.user_phones (
    user_id uuid primary key references public.profiles(id) on delete cascade,
    phone text not null check (phone ~ '^\+[0-9]{8,15}$'),
    updated_at timestamptz not null default now()
);
alter table public.user_phones enable row level security;
revoke all on public.user_phones from public, anon, authenticated;
grant select, insert, update, delete on public.user_phones to authenticated;
grant all on public.user_phones to service_role;
drop policy if exists user_phones_select on public.user_phones;
create policy user_phones_select on public.user_phones for select using (user_id = auth.uid() or (select public.has_right('users.phone')));
drop policy if exists user_phones_write on public.user_phones;
create policy user_phones_write on public.user_phones for all using (user_id = auth.uid() or (select public.is_admin())) with check (user_id = auth.uid() or (select public.is_admin()));

-- regisztracio: a megadott telefonszam a sajat tablajaba kerul, a belepesi adatok kozul toroljuk. Hibas szam miatt a regisztracio nem all meg.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    insert into public.profiles (id, email, full_name, role)
    values (new.id, lower(new.email), coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
            case when exists (select 1 from public.profiles) then 'student' else 'admin' end);
    if new.raw_user_meta_data ? 'phone' then
        if new.raw_user_meta_data->>'phone' ~ '^\+[0-9]{8,15}$' then
            insert into public.user_phones (user_id, phone) values (new.id, new.raw_user_meta_data->>'phone');
        end if;
        update auth.users set raw_user_meta_data = raw_user_meta_data - 'phone' where id = new.id;
    end if;
    return new;
end $$;

-- ---------- a meglevo Admin-fuggvenyek: admin helyett a megfelelo jog kell ----------
create or replace function public.admin_target(p_user uuid) returns text
language plpgsql stable security definer set search_path = public as $$
declare p public.profiles;
begin
    if p_user = auth.uid() then raise exception 'Saját magadat nem tilthatod ki és nem törölheted.'; end if;
    select * into p from public.profiles where id = p_user;
    if p.id is null then raise exception 'Ez a felhasználó már nem létezik.'; end if;
    if p.role = 'admin' then raise exception 'Admint nem lehet kitiltani vagy törölni. Előbb vedd el az admin szerepkörét.'; end if;
    if not public.is_admin() and (p.role <> 'student' or exists (select 1 from public.group_members m join public.access_groups g on g.id = m.group_id where m.user_id = p_user and g.kind = 'right')) then
        raise exception 'Tanárt és kezelőt csak admin tilthat ki vagy törölhet.';
    end if;
    return coalesce(nullif(p.full_name, ''), p.email, '');
end $$;
revoke all on function public.admin_target(uuid) from public, anon, authenticated;

create or replace function public.admin_users(p_filter jsonb default '{}', p_sort text default 'seen', p_after jsonb default null, p_limit int default 25) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
    v_like text := '%' || replace(replace(replace(replace(lower(trim(coalesce(p_filter ->> 'q', ''))), '\', '\\'), '%', '\%'), '_', '\_'), ' ', '%') || '%';
    v_roles text[] := array(select jsonb_array_elements_text(coalesce(p_filter -> 'roles', '[]')));
    v_levels text[] := array(select jsonb_array_elements_text(coalesce(p_filter -> 'levels', '[]')));
    v_teacher text := coalesce(p_filter ->> 'teacher', '');
    v_from text := 'public.profiles p join public.user_status s on s.user_id = p.id';
    v_where text := 'true'; v_page text := 'true';
    v_key text; v_id text := 'p.id'; v_type text := 'timestamptz'; v_desc boolean := true;
    v_rows jsonb; v_count int;
begin
    if not public.has_right('users.view') then raise exception 'Ehhez nincs jogod.'; end if;

    if p_sort in ('name', 'name_desc') then
        v_key := $q$lower(coalesce(p.full_name, '')) collate "hu-x-icu"$q$; v_type := 'text collate "hu-x-icu"'; v_desc := p_sort = 'name_desc';
    elsif p_sort = 'new' then v_key := 'p.created_at';
    else v_key := 's.last_seen'; v_id := 's.user_id';
    end if;

    if v_like <> '%%' then v_where := v_where || $q$ and lower(coalesce(p.full_name, '') || ' ' || coalesce(p.email, '')) like $1$q$; end if;
    if cardinality(v_roles) > 0 then
        v_where := v_where || ' and p.role = any ($2)' || case when 'student' = any (v_roles) then '' else $q$ and p.role <> 'student'$q$ end;
    end if;
    if cardinality(v_levels) > 0 then v_where := v_where || ' and p.level = any ($3)'; end if;
    if v_teacher = 'none' then v_where := v_where || $q$ and p.teacher_id is null and p.role = 'student'$q$;
    elsif v_teacher <> '' then v_where := v_where || ' and p.teacher_id = $4::uuid'; end if;
    if coalesce(p_filter ->> 'group', '') <> '' then v_where := v_where || ' and exists (select 1 from public.group_members m where m.group_id = $7 and m.user_id = p.id and public.still_valid(m.expires_at, m.renews))'; end if;
    if (p_filter ->> 'banned')::boolean then v_where := v_where || ' and s.banned_until > now()'; end if;
    if (p_filter ->> 'today')::boolean then v_where := v_where || ' and s.last_seen >= public.today_start()'; end if;
    if (p_filter ->> 'fresh')::boolean then v_where := v_where || $q$ and p.created_at >= now() - interval '7 days'$q$; end if;
    if p_after is not null then
        v_page := format($q$(%s, %s) %s (($5 ->> 'key')::%s, ($5 ->> 'id')::uuid)$q$, v_key, v_id, case when v_desc then '<' else '>' end, v_type);
    end if;

    execute format($q$
        select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'full_name', x.full_name, 'email', x.email, 'role', x.role, 'level', x.level,
                'teacher_id', x.teacher_id, 'teacher_name', (select coalesce(nullif(t.full_name, ''), t.email) from public.profiles t where t.id = x.teacher_id),
                'only_assigned', x.only_assigned,
                'groups', (select coalesce(jsonb_agg(g.name order by g.position, g.name), '[]') from public.group_members m join public.access_groups g on g.id = m.group_id where m.user_id = x.id and g.kind = 'package' and public.still_valid(m.expires_at, m.renews)),
                'role_group', (select jsonb_build_object('id', g.id, 'name', g.name) from public.group_members m join public.access_groups g on g.id = m.group_id where m.user_id = x.id and g.kind = 'right' limit 1), 'created_at', x.created_at, 'last_seen', x.last_seen, 'banned_until', x.banned_until,
                'cursor', jsonb_build_object('key', x.sort_key, 'id', x.id)) order by x.sort_key %5$s, x.id %5$s), '[]'::jsonb)
        from (select p.*, s.last_seen, case when s.banned_until > now() then s.banned_until end as banned_until, %1$s as sort_key
              from %2$s where %3$s and %4$s order by %1$s %5$s, %6$s %5$s limit $6) x $q$,
        v_key, v_from, v_where, v_page, case when v_desc then 'desc' else 'asc' end, v_id)
        into v_rows using v_like, v_roles, v_levels, v_teacher, p_after, greatest(1, least(coalesce(p_limit, 25), 100)), p_filter ->> 'group';
    if p_after is null then
        execute format('select count(*) from (select 1 from %s where %s limit 1001) c', v_from, v_where) into v_count using v_like, v_roles, v_levels, v_teacher, p_after, 0, p_filter ->> 'group';
    end if;
    return jsonb_build_object('rows', v_rows, 'count', v_count);
end $$;

create or replace function public.admin_overview() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
    if not public.is_staff() then raise exception 'Ehhez nincs jogod.'; end if;
    return jsonb_build_object(
        'users', (select count(*) from public.profiles),
        'today', (select count(*) from public.user_status where last_seen >= public.today_start()),
        'banned', (select count(*) from public.user_status where banned_until > now()),
        'open', (select count(*) from public.feedback where status = 'új'),
        'pending', (select coalesce(jsonb_object_agg(kind, n), '{}') from (select kind, count(*) n from public.content_items
            where status = 'pending' and kind <> 'exam' and coalesce((data -> 'meta' ->> 'done')::int, 0) >= coalesce((data -> 'meta' ->> 'total')::int, 0) group by kind) k),
        'ai_cost', case when public.is_admin() then public.ai_month_cost() end);
end $$;

create or replace function public.admin_ban_user(p_user uuid, p_days int, p_reason text default '') returns timestamptz
language plpgsql security definer set search_path = public as $$
declare who text := public.admin_target(p_user); v_until timestamptz;
begin
    if not public.has_right('users.ban') then raise exception 'Ehhez nincs jogod.'; end if;
    if p_days is null or p_days not between 0 and 36500 then raise exception 'Hibás időtartam.'; end if;
    if p_days > 0 then v_until := now() + make_interval(days => p_days); end if;
    update auth.users set banned_until = v_until where id = p_user;
    insert into public.user_status (user_id, banned_until) values (p_user, v_until) on conflict (user_id) do update set banned_until = excluded.banned_until;
    if v_until is not null then delete from auth.sessions where user_id = p_user; end if;
    perform public.log_write('felhasznalo',
        case when v_until is null then 'Kitiltás feloldva' when p_days >= 3650 then 'Felhasználó kitiltva visszavonásig' else 'Felhasználó kitiltva ' || p_days || ' napra' end,
        who, true, null, '#/admin', case when coalesce(p_reason, '') = '' then '{}'::jsonb else jsonb_build_object('indok', left(p_reason, 300)) end);
    return v_until;
end $$;

create or replace function public.admin_delete_user(p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
declare who text := public.admin_target(p_user);
begin
    if not public.has_right('users.delete') then raise exception 'Ehhez nincs jogod.'; end if;
    delete from auth.users where id = p_user;
    perform public.log_write('felhasznalo', 'Felhasználó törölve', who, true, null, '#/admin');
end $$;

create or replace function public.admin_users_bulk(p_users uuid[], p_action text, p_value text default '') returns int
language plpgsql security definer set search_path = public as $$
declare u uuid; n int := 0;
begin
    if not public.has_right(case p_action when 'ban' then 'users.ban' when 'delete' then 'users.delete' else 'users.edit' end) then raise exception 'Ehhez nincs jogod.'; end if;
    if coalesce(cardinality(p_users), 0) not between 1 and 500 then raise exception 'Egyszerre legfeljebb 500 felhasználó jelölhető ki.'; end if;
    if p_action = 'level' then
        update public.profiles set level = p_value where id = any (p_users) and (role = 'student' or public.is_admin());
        get diagnostics n = row_count;
    elsif p_action = 'teacher' then
        if p_value <> '' and not exists (select 1 from public.profiles where id = p_value::uuid and role <> 'student') then raise exception 'A kiválasztott tanár már nem tanár.'; end if;
        perform set_config('lp.claim', 'on', true);
        update public.profiles set teacher_id = nullif(p_value, '')::uuid where id = any (p_users) and role = 'student';
        get diagnostics n = row_count;
    elsif p_action in ('ban', 'delete') then
        foreach u in array p_users loop
            if p_action = 'ban' then perform public.admin_ban_user(u, p_value::int); else perform public.admin_delete_user(u); end if;
            n := n + 1;
        end loop;
    else raise exception 'Ismeretlen művelet.';
    end if;
    return n;
end $$;

-- az adatlap mentese. Szerepkort csak admin adhat; aki nem admin, csak diak szintjet, tanarat es a "csak kiosztott" jelet allithatja
create or replace function public.admin_user_save(p_user uuid, p_patch jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare p public.profiles; v_teacher uuid := nullif(p_patch ->> 'teacher_id', '')::uuid;
begin
    if not public.has_right('users.edit') then raise exception 'Ehhez nincs jogod.'; end if;
    select * into p from public.profiles where id = p_user;
    if p.id is null then raise exception 'Ez a felhasználó már nem létezik.'; end if;
    if not public.is_admin() and p.role <> 'student' then raise exception 'Tanár és admin adatait csak admin módosíthatja.'; end if;
    if p_patch ? 'role' and not public.is_admin() then raise exception 'Szerepkört csak admin adhat.'; end if;
    if v_teacher is not null and not exists (select 1 from public.profiles where id = v_teacher and role <> 'student') then raise exception 'A kiválasztott tanár már nem tanár.'; end if;
    perform set_config('lp.claim', 'on', true);
    update public.profiles set
        level = coalesce(p_patch ->> 'level', level),
        teacher_id = case when p_patch ? 'teacher_id' then v_teacher else teacher_id end,
        only_assigned = coalesce((p_patch ->> 'only_assigned')::boolean, only_assigned)
        where id = p_user;
    if p_patch ? 'role' then perform public.role_apply(array[p_user], p_patch ->> 'role'); end if;
end $$;
revoke all on function public.admin_user_save(uuid, jsonb) from public, anon;
grant execute on function public.admin_user_save(uuid, jsonb) to authenticated;

create or replace function public.admin_log(p_filter jsonb default '{}', p_before timestamptz default null, p_limit int default 200) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
    since timestamptz := now() - make_interval(days => least(greatest(coalesce((p_filter ->> 'days')::int, 7), 1), 90));
    who uuid := nullif(p_filter ->> 'user', '')::uuid;
    in_area text := coalesce(p_filter ->> 'area', '');
    bad boolean := coalesce((p_filter ->> 'bad')::boolean, false);
    q text := lower(trim(coalesce(p_filter ->> 'q', '')));
    n int := least(greatest(coalesce(p_limit, 200), 1), 1000);
    found_rows jsonb; found_count int;
begin
    if not public.has_right('log') then raise exception 'Ehhez nincs jogod.'; end if;

    with events as (
        (select l.at, l.user_id, l.user_name, l.area, l.action, l.target, l.ok, l.error, l.page, l.details, null::int as seconds
         from public.activity_log l
         where l.at >= since and (p_before is null or l.at < p_before) and (who is null or l.user_id = who)
           and (in_area = '' or l.area = in_area) and (not bad or not l.ok)
           and (q = '' or strpos(lower(concat_ws(' ', l.user_name, l.action, l.target, l.error, l.page)), q) > 0)
         order by l.at desc fetch first n rows with ties)
        union all
        (select v.at, v.user_id, coalesce(nullif(p.full_name, ''), p.email, ''), 'oldal', 'Megnyitotta: ' || coalesce(nullif(v.title, ''), v.path), '', true, null, '#' || v.path, '{}'::jsonb, v.seconds
         from public.page_views v join public.profiles p on p.id = v.user_id
         where v.at >= since and (p_before is null or v.at < p_before) and (who is null or v.user_id = who)
           and in_area in ('', 'oldal') and not bad
           and (q = '' or strpos(lower(concat_ws(' ', p.full_name, p.email, v.title, v.path)), q) > 0)
         order by v.at desc fetch first n rows with ties)
    ), chunk as (select * from events order by at desc fetch first n rows with ties)
    select coalesce(jsonb_agg(to_jsonb(chunk) order by at desc), '[]'::jsonb) into found_rows from chunk;

    if p_before is null then
        select count(*) into found_count from (
            (select 1 from public.activity_log l
             where l.at >= since and (who is null or l.user_id = who) and (in_area = '' or l.area = in_area) and (not bad or not l.ok)
               and (q = '' or strpos(lower(concat_ws(' ', l.user_name, l.action, l.target, l.error, l.page)), q) > 0) limit 1001)
            union all
            (select 1 from public.page_views v join public.profiles p on p.id = v.user_id
             where v.at >= since and (who is null or v.user_id = who) and in_area in ('', 'oldal') and not bad
               and (q = '' or strpos(lower(concat_ws(' ', p.full_name, p.email, v.title, v.path)), q) > 0) limit 1001)
        ) c;
        found_count := least(found_count, 1001);
    end if;
    return jsonb_build_object('rows', found_rows, 'count', found_count, 'more', jsonb_array_length(found_rows) >= n);
end $$;

-- a beerkezett keresek: aki a listaban van, vagy megkapta ezt a jogot
create or replace function public.is_support() returns boolean
language sql stable security definer set search_path = public as $$
    select public.has_right('support') or exists (select 1 from public.support_agents where user_id = auth.uid())
$$;

-- kozos feladatbank: jovahagyas, szerkesztes, torles
drop policy if exists content_select on public.content_items;
create policy content_select on public.content_items for select using (status = 'approved' or created_by = auth.uid() or (select public.has_right('bank')));
drop policy if exists content_update on public.content_items;
create policy content_update on public.content_items for update using ((select public.has_right('bank')));
drop policy if exists content_delete on public.content_items;
create policy content_delete on public.content_items for delete using (created_by = auth.uid() or (select public.has_right('bank')));

-- a szerkesztesi zarat (Modositas gomb) a megfelelo szerepkoru is lefoglalhatja
do $$
declare src text := pg_get_functiondef('public.lock_take(text,text,int)'::regprocedure);
    old_check text := 'if coalesce(public.my_role(), '''') not in (''admin'', ''teacher'') then';
begin
    if strpos(src, old_check) > 0 then execute replace(src, old_check, 'if coalesce(public.my_role(), '''') not in (''admin'', ''teacher'') and not public.is_staff() then'); end if;
end $$;

-- forum: annak, akinek a csomagjaban benne van
create or replace function public.forum_uid() returns uuid
language plpgsql stable security definer set search_path = public as $$
declare u uuid := public.cup_uid();
begin
    if not public.is_admin() and not exists (
        with own as (select g.* from public.group_members m join public.access_groups g on g.id = m.group_id where m.user_id = u and g.kind = 'package' and public.still_valid(m.expires_at, m.renews))
        select 1 from (select * from own union all select * from public.access_groups where is_default and not exists (select 1 from own)) g
        where (g.parts is null or g.parts && '{*,t:contact,f:forum}') and coalesce(g.legacy ->> 'forum', '') <> 'false') then
        raise exception 'A fórum nincs benne a csomagodban.';
    end if;
    return u;
end $$;
notify pgrst, 'reload schema';

-- ===== Londinium oktatasi anyagok (bemutatok.sql) =====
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
