-- Create registrations table for hackathon participants
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null unique,
  phone text not null,
  college text not null,
  academic_year text not null,
  team_name text,
  team_size integer check (team_size >= 1 and team_size <= 4),
  previous_experience text,
  areas_of_interest text,
  payment_status text default 'pending' check (payment_status in ('pending', 'completed', 'failed')),
  payment_screenshot_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.registrations enable row level security;

-- Create policies for registrations
create policy "registrations_insert_public"
  on public.registrations for insert
  with check (true);

create policy "registrations_select_own"
  on public.registrations for select
  using (true);

create policy "registrations_update_own"
  on public.registrations for update
  using (true);
