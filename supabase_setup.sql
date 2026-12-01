-- NITAI STARS V2: run in Supabase SQL Editor.
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text, stage_name text, category text, bio text,
 status text not null default 'pending' check(status in ('pending','active','paused','declined')),
 role text not null default 'creator' check(role in ('creator','admin')),
 created_at timestamptz not null default now()
);
create table if not exists public.announcements (
 id bigint generated always as identity primary key,
 title text not null, body text not null,
 creator_id uuid references auth.users(id) on delete cascade,
 created_by uuid not null references auth.users(id),
 created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.announcements enable row level security;

-- SECURITY DEFINER helper avoids recursive RLS checks on profiles.
create or replace function public.is_nitai_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'); $$;

drop policy if exists profile_read on public.profiles;
create policy profile_read on public.profiles for select to authenticated
using (id = auth.uid() or public.is_nitai_admin());
-- Only admins can update profile records. Creators cannot promote themselves to admin.
drop policy if exists profile_update on public.profiles;
create policy profile_update on public.profiles for update to authenticated
using (public.is_nitai_admin()) with check (public.is_nitai_admin());

drop policy if exists announcement_read on public.announcements;
create policy announcement_read on public.announcements for select to authenticated
using (creator_id is null or creator_id = auth.uid() or public.is_nitai_admin());
drop policy if exists announcement_insert on public.announcements;
create policy announcement_insert on public.announcements for insert to authenticated
with check (created_by = auth.uid() and public.is_nitai_admin());

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
 insert into public.profiles(id, full_name, stage_name, role, status)
 values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''),
         coalesce(new.raw_user_meta_data->>'stage_name',''), 'creator', 'pending');
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- After creating the owner's account in Supabase Auth, promote ONLY that account:
-- update public.profiles p set role='admin' from auth.users u
-- where p.id=u.id and u.email='YOUR-ADMIN-EMAIL';
