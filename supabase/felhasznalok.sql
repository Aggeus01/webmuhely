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
