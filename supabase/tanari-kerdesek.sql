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
