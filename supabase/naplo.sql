-- Londinium: tevékenységnapló (ki mit csinált, mikor, mi akadt el; Admin › Tevékenységnapló, #/log)
-- és szerkesztési zár a Módosítás gombhoz (egyszerre csak egy ember szerkeszthet egy űrlapot, 10 perces visszaszámlálással).
-- Az SQL Editorban egyben lefuttatni (újrafuttatható). A schema.sql végén is benne van.
-- Előfeltétel: schema.sql (profiles, is_admin), ai-koltseg.sql (app_settings, user_settings), bank.sql (content_items).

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
