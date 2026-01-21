-- Initial database schema for 3D Portfolio Template
-- Run this migration with: supabase db push

-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- Works/Projects table
create table if not exists works (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  slug text unique not null,
  description text,
  thumbnail_url text,
  is_published boolean default false,
  is_featured boolean default false,
  metadata jsonb default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3D Models table
create table if not exists models (
  id uuid primary key default gen_random_uuid(),
  work_id uuid references works(id) on delete cascade not null,
  name text not null,
  r2_key text not null,
  file_type text,
  file_size bigint,
  thumbnail_url text,
  transform jsonb default '{"position": [0,0,0], "rotation": [0,0,0], "scale": [1,1,1]}',
  created_at timestamptz default now()
);

-- Site settings table
create table if not exists site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz default now()
);

-- Analytics/Events table
create table if not exists analytics (
  id uuid primary key default gen_random_uuid(),
  work_id uuid references works(id) on delete cascade,
  event_type text,
  metadata jsonb default '{}',
  created_at timestamptz default now()
);

-- Create indexes for better query performance
create index if not exists idx_works_user_id on works(user_id);
create index if not exists idx_works_slug on works(slug);
create index if not exists idx_works_is_published on works(is_published);
create index if not exists idx_works_is_featured on works(is_featured);
create index if not exists idx_works_created_at on works(created_at desc);
create index if not exists idx_models_work_id on models(work_id);
create index if not exists idx_analytics_work_id on analytics(work_id);
create index if not exists idx_analytics_event_type on analytics(event_type);
create index if not exists idx_analytics_created_at on analytics(created_at desc);

-- Enable Row Level Security
alter table works enable row level security;
alter table models enable row level security;
alter table site_settings enable row level security;
alter table analytics enable row level security;

-- RLS Policies for works

-- Public can view published works
create policy "Public works are viewable by everyone"
  on works for select
  using (is_published = true);

-- Users can view their own works (including unpublished)
create policy "Users can view own works"
  on works for select
  using (auth.uid() = user_id);

-- Users can insert their own works
create policy "Users can insert own works"
  on works for insert
  with check (auth.uid() = user_id);

-- Users can update their own works
create policy "Users can update own works"
  on works for update
  using (auth.uid() = user_id);

-- Users can delete their own works
create policy "Users can delete own works"
  on works for delete
  using (auth.uid() = user_id);

-- RLS Policies for models

-- Models are viewable if the parent work is viewable
create policy "Models are viewable with their works"
  on models for select
  using (
    exists (
      select 1 from works
      where works.id = models.work_id
      and (works.is_published = true or works.user_id = auth.uid())
    )
  );

-- Users can manage models for their works
create policy "Users can insert models for own works"
  on models for insert
  with check (
    exists (
      select 1 from works
      where works.id = work_id
      and works.user_id = auth.uid()
    )
  );

create policy "Users can update models for own works"
  on models for update
  using (
    exists (
      select 1 from works
      where works.id = work_id
      and works.user_id = auth.uid()
    )
  );

create policy "Users can delete models for own works"
  on models for delete
  using (
    exists (
      select 1 from works
      where works.id = work_id
      and works.user_id = auth.uid()
    )
  );

-- RLS Policies for site_settings

-- Public can read site settings
create policy "Site settings are readable by everyone"
  on site_settings for select
  using (true);

-- Only authenticated users can modify settings
-- In production, you might want to restrict this further to admins
create policy "Authenticated users can manage settings"
  on site_settings for all
  using (auth.role() = 'authenticated');

-- RLS Policies for analytics

-- Anyone can insert analytics events
create policy "Anyone can insert analytics"
  on analytics for insert
  with check (true);

-- Users can view analytics for their works
create policy "Users can view analytics for own works"
  on analytics for select
  using (
    exists (
      select 1 from works
      where works.id = analytics.work_id
      and works.user_id = auth.uid()
    )
  );

-- Function to update updated_at timestamp
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Trigger to auto-update updated_at
create trigger update_works_updated_at
  before update on works
  for each row
  execute function update_updated_at_column();

create trigger update_site_settings_updated_at
  before update on site_settings
  for each row
  execute function update_updated_at_column();
