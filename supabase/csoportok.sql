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
