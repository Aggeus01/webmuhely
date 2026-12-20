-- LinguaPort: orafoglalas es tanari oradij. Az SQL Editorban egyben lefuttatni (ujra futtathato).
-- A schema.sql is tartalmazza, uj projektnel eleg azt futtatni.

-- tanari oradij (Ft / 60 perc) es rovid bemutatkozas
alter table public.profiles add column if not exists hourly_rate integer check (hourly_rate is null or hourly_rate between 0 and 1000000);
alter table public.profiles add column if not exists teacher_bio text not null default '';

-- az oradijat es a bemutatkozast csak a tanar maga (vagy az admin) allithatja
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
    if public.is_admin() then return new; end if;
    if new.role is distinct from old.role or new.email is distinct from old.email then
        raise exception 'Ehhez admin jog kell.';
    end if;
    if new.teacher_id is distinct from old.teacher_id and coalesce(current_setting('lp.claim', true), '') <> 'on' then
        raise exception 'A tanár hozzárendelést az admin vagy a claim_student végzi.';
    end if;
    if old.id = auth.uid() and public.my_role() = 'student'
       and (new.only_assigned is distinct from old.only_assigned or (old.only_assigned and new.level is distinct from old.level)) then
        raise exception 'Ezt a tanárod állítja be.';
    end if;
    if old.id <> auth.uid() and (new.full_name is distinct from old.full_name) then
        raise exception 'Más nevét nem módosíthatod.';
    end if;
    if (new.hourly_rate is distinct from old.hourly_rate or new.teacher_bio is distinct from old.teacher_bio)
       and (old.id <> auth.uid() or public.my_role() <> 'teacher') then
        raise exception 'Az óradíjat a tanár maga vagy az admin állítja.';
    end if;
    return new;
end $$;

-- idopontok: a tanar meghirdeti, a diak lefoglalja
create table if not exists public.slots (
    id uuid primary key default gen_random_uuid(),
    teacher_id uuid not null references public.profiles(id) on delete cascade,
    starts_at timestamptz not null,
    minutes integer not null default 60 check (minutes between 15 and 240),
    student_id uuid references public.profiles(id) on delete set null,
    booked_at timestamptz,
    price integer,
    note text not null default '',
    created_at timestamptz not null default now(),
    unique (teacher_id, starts_at)
);
create index if not exists slots_time on public.slots (teacher_id, starts_at);

alter table public.slots enable row level security;
-- kozvetlenul csak a sajat idopontjait latja / kezeli a tanar (a diak a sajat foglalasat);
-- a naptarat mindenki a slots_list fuggvenyen at latja (ott a mas diakok neve rejtve marad)
drop policy if exists slots_select on public.slots;
create policy slots_select on public.slots for select
    using (teacher_id = auth.uid() or student_id = auth.uid() or public.is_admin());
drop policy if exists slots_insert on public.slots;
create policy slots_insert on public.slots for insert
    with check ((teacher_id = auth.uid() and public.my_role() in ('teacher', 'admin')) or public.is_admin());
drop policy if exists slots_update on public.slots;
create policy slots_update on public.slots for update using (teacher_id = auth.uid() or public.is_admin());
drop policy if exists slots_delete on public.slots;
create policy slots_delete on public.slots for delete using (teacher_id = auth.uid() or public.is_admin());

-- naptar: egy tanar idopontjai (p_teacher), vagy ha az ures, a sajat foglalasaim (diakkent es tanarkent)
create or replace function public.slots_list(p_teacher uuid, p_from timestamptz, p_to timestamptz)
returns table (id uuid, teacher_id uuid, teacher_name text, starts_at timestamptz, minutes integer, booked boolean,
               mine boolean, student_id uuid, student_name text, price integer, note text)
language sql stable security definer set search_path = public as $$
    select s.id, s.teacher_id, t.full_name, s.starts_at, s.minutes, s.student_id is not null,
           coalesce(s.student_id = auth.uid(), false),
           case when s.teacher_id = auth.uid() or s.student_id = auth.uid() or public.is_admin() then s.student_id end,
           case when s.teacher_id = auth.uid() or s.student_id = auth.uid() or public.is_admin() then st.full_name end,
           coalesce(s.price, case when t.hourly_rate is null then null else round(t.hourly_rate * s.minutes / 60.0)::int end),
           case when s.teacher_id = auth.uid() or s.student_id = auth.uid() or public.is_admin() then s.note else '' end
    from public.slots s
    join public.profiles t on t.id = s.teacher_id
    left join public.profiles st on st.id = s.student_id
    where auth.uid() is not null and s.starts_at >= p_from and s.starts_at < p_to
      and case when p_teacher is null
               then s.student_id = auth.uid() or (s.teacher_id = auth.uid() and s.student_id is not null)
               else s.teacher_id = p_teacher end
    order by s.starts_at
$$;

-- foglalas: csak szabad, jovobeli idopontra; az arat a foglalaskor rogzitjuk
create or replace function public.book_slot(p_slot uuid, p_note text default '') returns public.slots
language plpgsql security definer set search_path = public as $$
declare r public.slots;
begin
    if auth.uid() is null then raise exception 'Jelentkezz be.'; end if;
    update public.slots s set student_id = auth.uid(), booked_at = now(), note = left(coalesce(p_note, ''), 500),
           price = (select case when p.hourly_rate is null then null else round(p.hourly_rate * s.minutes / 60.0)::int end
                    from public.profiles p where p.id = s.teacher_id)
     where s.id = p_slot and s.student_id is null and s.starts_at > now() and s.teacher_id <> auth.uid()
    returning * into r;
    if r.id is null then raise exception 'Ezt az időpontot már lefoglalták, vagy elmúlt.'; end if;
    return r;
end $$;

-- lemondas: a diak a sajatjat, a tanar a naptaraban levot, az admin barmelyiket (csak jovobeli)
create or replace function public.cancel_booking(p_slot uuid) returns public.slots
language plpgsql security definer set search_path = public as $$
declare r public.slots;
begin
    update public.slots s set student_id = null, booked_at = null, note = '', price = null
     where s.id = p_slot and s.starts_at > now()
       and (s.student_id = auth.uid() or s.teacher_id = auth.uid() or public.is_admin())
    returning * into r;
    if r.id is null then raise exception 'Ezt a foglalást nem tudod lemondani.'; end if;
    return r;
end $$;

grant select, insert, update, delete on public.slots to authenticated;
grant all on public.slots to service_role;
grant execute on function public.slots_list(uuid, timestamptz, timestamptz), public.book_slot(uuid, text),
    public.cancel_booking(uuid) to authenticated;
