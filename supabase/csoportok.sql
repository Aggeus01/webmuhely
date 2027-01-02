-- Londinium: csoportok. Az SQL Editorban egyben lefuttatni (ujrafuttathato). A schema.sql is tartalmazza.
-- Elotte kell: felhasznalok.sql, oldalnaplo.sql, ugyfelszolgalat.sql.
--
-- Ketfele csoport van (a minta a PLM: bal oldalt a csoportok, jobb oldalt a fa, abbol kap egy-egy reszt a csoport):
--   package = elofizetesi csomag: mit tanulhat a diak. A parts a tananyag fajanak kulcsai (js/packages.js), pl. 'g:ps', 't:words', '*'.
--   right   = jogkor: mit kezelhet a tagja az Adminban. A parts a jogok kulcsai (js/rights.js), pl. 'users.ban'.
-- Egy felhasznalo tobb csoportban is lehet. Az admin mindent megtehet; jogkort csak admin szerkeszthet es adhat.
create table if not exists public.access_groups (
    id text primary key default replace(gen_random_uuid()::text, '-', ''),
    kind text not null check (kind in ('package', 'right')),
    name text not null check (length(btrim(name)) between 1 and 60),
    parts text[],                               -- null = regi csomag, a legacy oszlop mondja meg, mi nincs benne
    legacy jsonb,
    ai jsonb not null default '{}'::jsonb,      -- napi AI-keret: a csomagok kozul a legbokezubb ervenyes
    is_default boolean not null default false,  -- csomag, amely minden diaknak jar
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
        where m.user_id = auth.uid() and g.kind = 'right' and cardinality(g.parts) > 0)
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
-- a mostani felhasznalok semmit nem veszitenek: ha eddig nem volt csomag, a "Teljes" mindenkinek jar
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

-- ---------- csoportok kezelese ----------
-- szabad-e ehhez a fajtahoz nyulni: jogkorhoz csak admin, kulonben barki joggal nagyobb jogot adhatna maganak
create or replace function public.group_check(p_kind text, p_right text) returns void
language plpgsql stable security definer set search_path = public as $$
begin
    if p_kind = 'right' and not public.is_admin() then raise exception 'Jogkört csak admin kezelhet.'; end if;
    if not public.has_right(p_right) then raise exception 'Ehhez nincs jogod.'; end if;
end $$;
revoke all on function public.group_check(text, text) from public, anon, authenticated;

-- minden csoport a tagok szamaval
create or replace function public.group_list() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
    if not (public.has_right('groups.give') or public.has_right('groups.edit') or public.has_right('users.view')) then raise exception 'Ehhez nincs jogod.'; end if;
    return coalesce((select jsonb_agg(to_jsonb(g) || jsonb_build_object('members', coalesce(c.n, 0)) order by g.position, g.created_at, g.name)
        from public.access_groups g left join (select group_id, count(*) n from public.group_members group by group_id) c on c.group_id = g.id), '[]'::jsonb);
end $$;

-- uj csoport (id nelkul) vagy mentes; visszaadja az azonositot
create or replace function public.group_save(p_group jsonb) returns text
language plpgsql security definer set search_path = public as $$
declare
    v_id text := nullif(p_group ->> 'id', '');
    v_kind text := p_group ->> 'kind';
    v_name text := btrim(coalesce(p_group ->> 'name', ''));
    v_parts text[] := array(select distinct jsonb_array_elements_text(coalesce(p_group -> 'parts', '[]')) order by 1);
    v_default boolean := v_kind = 'package' and coalesce((p_group ->> 'is_default')::boolean, false);
    old public.access_groups;
begin
    if v_id is not null then
        select * into old from public.access_groups where id = v_id for update;
        if old.id is null then raise exception 'Ez a csoport már nem létezik.'; end if;
        v_kind := old.kind; v_default := v_kind = 'package' and coalesce((p_group ->> 'is_default')::boolean, false);
    end if;
    if v_kind is null or v_kind not in ('package', 'right') then raise exception 'Hibás csoportfajta.'; end if;
    perform public.group_check(v_kind, 'groups.edit');
    if length(v_name) not between 1 and 60 then raise exception 'A név 1–60 karakter legyen.'; end if;
    if cardinality(v_parts) > 500 then raise exception 'Túl sok elem.'; end if;
    if exists (select 1 from public.access_groups where kind = v_kind and lower(name) = lower(v_name) and id is distinct from v_id) then raise exception 'Már van ilyen nevű csoport.'; end if;
    if v_id is null then
        insert into public.access_groups (kind, name, parts, ai, is_default, position)
            values (v_kind, v_name, v_parts, coalesce(p_group -> 'ai', '{}'), v_default, (select coalesce(max(position), 0) + 1 from public.access_groups)) returning id into v_id;
    else
        update public.access_groups set name = v_name, parts = v_parts, legacy = null, ai = coalesce(p_group -> 'ai', '{}'), is_default = v_default where id = v_id;
    end if;
    perform public.log_write('csoport', case when old.id is null then 'Csoport létrehozva' else 'Csoport módosítva' end, v_name, true, null, '#/groups',
        jsonb_build_object('elotte', case when old.id is not null then to_jsonb(old) end, 'utana', (select to_jsonb(g) from public.access_groups g where g.id = v_id)));
    return v_id;
end $$;

create or replace function public.group_delete(p_id text) returns void
language plpgsql security definer set search_path = public as $$
declare g public.access_groups; n int;
begin
    select * into g from public.access_groups where id = p_id;
    if g.id is null then return; end if;
    perform public.group_check(g.kind, 'groups.edit');
    -- csomag nelkul mindenki mindent latna
    if g.kind = 'package' and (select count(*) from public.access_groups where kind = 'package') = 1 then raise exception 'Az utolsó csomag nem törölhető.'; end if;
    select count(*) into n from public.group_members where group_id = p_id;
    delete from public.access_groups where id = p_id;
    perform public.log_write('csoport', 'Csoport törölve', g.name, true, null, '#/groups', to_jsonb(g) || jsonb_build_object('tagok', n));
end $$;

-- csoport adasa vagy elvetele; csomagot csak diak kaphat, jogkort barki, aki nem admin (annak ugyis minden szabad). Visszaadja, hanynal valtozott.
create or replace function public.group_set(p_users uuid[], p_group text, p_on boolean) returns int
language plpgsql security definer set search_path = public as $$
declare g public.access_groups; n int; who text;
begin
    select * into g from public.access_groups where id = p_group;
    if g.id is null then raise exception 'Ez a csoport már nem létezik.'; end if;
    perform public.group_check(g.kind, 'groups.give');
    if coalesce(cardinality(p_users), 0) not between 1 and 500 then raise exception 'Egyszerre legfeljebb 500 felhasználó jelölhető ki.'; end if;
    if p_on then
        insert into public.group_members (user_id, group_id, created_by)
            select p.id, g.id, auth.uid() from public.profiles p where p.id = any (p_users) and case g.kind when 'package' then p.role = 'student' else p.role <> 'admin' end
            on conflict do nothing;
    else
        delete from public.group_members where group_id = g.id and user_id = any (p_users);
    end if;
    get diagnostics n = row_count;
    if n > 0 then
        select string_agg(coalesce(nullif(full_name, ''), email), ', ') into who from (select full_name, email from public.profiles where id = any (p_users) limit 5) x;
        perform public.log_write('csoport', case when p_on then 'Megkapta: ' else 'Elvéve: ' end || g.name || case when n > 1 then ' (' || n || ' felhasználó)' else '' end, who, true, null, '#/groups', jsonb_build_object('csoport', g.id, 'felhasznalok', to_jsonb(p_users)));
    end if;
    return n;
end $$;

-- a csomagot minden mostani diak megkapja (pl. mielott a mindenkinek jaro csomag szukul)
create or replace function public.group_give_all(p_group text) returns int
language plpgsql security definer set search_path = public as $$
declare g public.access_groups; n int;
begin
    select * into g from public.access_groups where id = p_group and kind = 'package';
    if g.id is null then raise exception 'Ez a csomag már nem létezik.'; end if;
    perform public.group_check(g.kind, 'groups.give');
    insert into public.group_members (user_id, group_id, created_by) select id, g.id, auth.uid() from public.profiles where role = 'student' on conflict do nothing;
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
    select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'full_name', x.full_name, 'email', x.email, 'role', x.role, 'level', x.level, 'has', x.has,
            'cursor', jsonb_build_object('key', x.key, 'id', x.id)) order by x.key collate "hu-x-icu", x.id), '[]') into v_rows
    from (select p.id, p.full_name, p.email, p.role, p.level, lower(coalesce(p.full_name, '')) as key, m.user_id is not null as has
          from public.profiles p left join public.group_members m on m.user_id = p.id and m.group_id = g.id
          where (case when v_like = '%%' then m.user_id is not null else lower(coalesce(p.full_name, '') || ' ' || coalesce(p.email, '')) like v_like end)
            and case g.kind when 'package' then p.role = 'student' else p.role <> 'admin' end
            and (p_after is null or ((lower(coalesce(p.full_name, '')) collate "hu-x-icu"), p.id) > ((p_after ->> 'key') collate "hu-x-icu", (p_after ->> 'id')::uuid))
          order by lower(coalesce(p.full_name, '')) collate "hu-x-icu", p.id limit greatest(1, least(coalesce(p_limit, 25), 100))) x;
    return v_rows;
end $$;
revoke all on function public.group_list(), public.group_save(jsonb), public.group_delete(text), public.group_set(uuid[], text, boolean), public.group_give_all(text), public.group_users(text, text, jsonb, int) from public, anon;
grant execute on function public.group_list(), public.group_save(jsonb), public.group_delete(text), public.group_set(uuid[], text, boolean), public.group_give_all(text), public.group_users(text, text, jsonb, int) to authenticated;

-- akit adminna tesznek, annak nem kell csoport; akibol tanar lesz, annak a csomag nem szamit: a tagsag megmarad, hatasa nincs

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
    if coalesce(p_filter ->> 'group', '') <> '' then v_where := v_where || ' and exists (select 1 from public.group_members m where m.group_id = $7 and m.user_id = p.id)'; end if;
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
                'groups', (select coalesce(jsonb_agg(g.name order by g.kind desc, g.position, g.name), '[]') from public.group_members m join public.access_groups g on g.id = m.group_id where m.user_id = x.id), 'created_at', x.created_at, 'last_seen', x.last_seen, 'banned_until', x.banned_until,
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
        role = coalesce(p_patch ->> 'role', role), level = coalesce(p_patch ->> 'level', level),
        teacher_id = case when p_patch ? 'teacher_id' then v_teacher else teacher_id end,
        only_assigned = coalesce((p_patch ->> 'only_assigned')::boolean, only_assigned)
        where id = p_user;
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

-- a szerkesztesi zarat (Modositas gomb) a jogkorrel rendelkezo is lefoglalhatja
do $$
declare src text := pg_get_functiondef('public.lock_take(text,text,int)'::regprocedure);
    old_check text := 'if coalesce(public.my_role(), '''') not in (''admin'', ''teacher'') then';
begin
    if strpos(src, old_check) > 0 then execute replace(src, old_check, 'if coalesce(public.my_role(), '''') not in (''admin'', ''teacher'') and not public.is_staff() then'); end if;
end $$;
notify pgrst, 'reload schema';
