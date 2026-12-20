-- LinguaPort adatbazis. A Supabase SQL Editorban egyben lefuttatni (ujra futtathato).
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
