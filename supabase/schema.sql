create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  tags text[] not null default '{}',
  description text not null default '',
  content text not null default '',
  version text not null default '1.0.0',
  is_featured boolean not null default false,
  status text not null default 'published'
    check (status in ('published', 'beta', 'maintenance')),
  seo jsonb not null default '{}'::jsonb,
  assets jsonb not null default '{}'::jsonb,
  stats jsonb not null default
    '{"plays":0,"likes":0,"rating_avg":0,"rating_count":0}'::jsonb,
  leaderboard_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.games enable row level security;
alter table public.admin_users enable row level security;

create policy "Admins can read their own admin record"
on public.admin_users
for select
to authenticated
using (user_id = auth.uid());

create policy "Public can read published games"
on public.games
for select
to anon, authenticated
using (status = 'published');

create policy "Admins can read every game"
on public.games
for select
to authenticated
using (exists (
  select 1 from public.admin_users
  where user_id = auth.uid()
));

create policy "Admins can insert games"
on public.games
for insert
to authenticated
with check (exists (
  select 1 from public.admin_users
  where user_id = auth.uid()
));

create policy "Admins can update games"
on public.games
for update
to authenticated
using (exists (
  select 1 from public.admin_users
  where user_id = auth.uid()
))
with check (exists (
  select 1 from public.admin_users
  where user_id = auth.uid()
));

create policy "Admins can delete games"
on public.games
for delete
to authenticated
using (exists (
  select 1 from public.admin_users
  where user_id = auth.uid()
));

create or replace function public.increment_game_plays(game_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.games
  set stats = jsonb_set(
    coalesce(stats, '{}'::jsonb),
    '{plays}',
    to_jsonb(coalesce((stats ->> 'plays')::integer, 0) + 1),
    true
  )
  where id = game_id;
$$;

revoke all on function public.increment_game_plays(uuid) from public;
grant execute on function public.increment_game_plays(uuid) to anon, authenticated;
