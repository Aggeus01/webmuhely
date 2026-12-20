-- LinguaPort: AI-koltseg vedelem. Az SQL Editorban egyben lefuttatni (ujrafuttathato). A schema.sql is tartalmazza.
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
