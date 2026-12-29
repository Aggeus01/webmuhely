-- Londinium: AI-kérések naplója és szerveren futó könyvírás.
-- Az SQL Editorban egyben lefuttatni (újrafuttatható). A schema.sql is tartalmazza.
-- Minden AI-kérés (könyvírás, levél- és esszépontozás, AI tanár, olvasmány stb.) egy sor:
-- látszik, hogy fut, kész, vagy elakadt, és ha elakadt, miért. A diák a sajátját, az admin mindenkiét látja.
-- A könyvírás (kind 'book') a szerveren fut fejezetről fejezetre, a böngésző bezárása után is.
create table if not exists public.ai_requests (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
    kind text not null,                       -- az AI mód (gen_book_plan, grade_writing, chat …) vagy 'book'
    title text not null default '',
    status text not null default 'running' check (status in ('running', 'done', 'failed')),
    progress int not null default 0,          -- könyvnél: kész fejezetek
    total int not null default 0,             -- könyvnél: összes fejezet
    ref_id text,                              -- könyvnél: a content_items azonosítója
    page text,                                -- az oldal, ahonnan indult (pl. #/essay)
    error text,                               -- magyar nyelvű ok, ha elakadt
    error_code text,                          -- network, page_hidden, not_deployed, old_function, limit, timeout, ai_error …
    attempts int not null default 0,          -- szerveres újrapróbálkozások száma
    lease_until timestamptz,                  -- szerveres könyvírás: ameddig egy futás foglalja
    params jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    finished_at timestamptz
);
create index if not exists ai_requests_user on public.ai_requests (user_id, created_at desc);
create index if not exists ai_requests_running on public.ai_requests (status, updated_at) where status = 'running';
alter table public.ai_requests enable row level security;
drop policy if exists ai_requests_select on public.ai_requests;
create policy ai_requests_select on public.ai_requests for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists ai_requests_insert on public.ai_requests;
create policy ai_requests_insert on public.ai_requests for insert with check (user_id = auth.uid() and kind <> 'book');
drop policy if exists ai_requests_update on public.ai_requests;
create policy ai_requests_update on public.ai_requests for update
    using ((user_id = auth.uid() or public.is_admin()) and kind <> 'book') with check ((user_id = auth.uid() or public.is_admin()) and kind <> 'book');
drop policy if exists ai_requests_delete on public.ai_requests;
create policy ai_requests_delete on public.ai_requests for delete using (user_id = auth.uid() or public.is_admin());
grant select, insert, update, delete on public.ai_requests to authenticated;
grant all on public.ai_requests to service_role;
