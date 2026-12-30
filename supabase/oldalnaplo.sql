-- Londinium: ki melyik oldalt nyitotta meg, mikor, és mennyi ideig használta (Admin › Tevékenységnapló, #/log).
-- Az SQL Editorban egyben lefuttatni (újrafuttatható). Előtte kell: naplo.sql. A schema.sql is tartalmazza.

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
