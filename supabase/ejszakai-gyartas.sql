-- Londinium: éjszakai feladatgyártás, próbavizsgákkal. Az SQL Editorban egyben lefuttatni (újrafuttatható).
-- Előtte kell: schema.sql vagy bank.sql + tanari-tartalom.sql, valaszkulcs.sql, naplo.sql.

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

-- a tevékenységnapló ne írjon külön sort a próbavizsga minden elkészült részéről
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
