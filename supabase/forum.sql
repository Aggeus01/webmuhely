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
