create extension if not exists pgcrypto;

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  company text,
  role text,
  email text not null,
  website text,
  industry text,
  project_title text not null,
  service text not null,
  project_duration text,
  technologies text[] not null default '{}',
  helped_with text[] not null default '{}',
  rating smallint not null check (rating between 1 and 5),
  communication_rating smallint not null check (communication_rating between 1 and 5),
  quality_rating smallint not null check (quality_rating between 1 and 5),
  speed_rating smallint not null check (speed_rating between 1 and 5),
  testimonial text not null,
  outcome text,
  impact_metric text,
  favorite_part text,
  improvement text,
  would_recommend boolean not null default false,
  work_again boolean not null default false,
  permission_to_publish boolean not null default false,
  show_name boolean not null default false,
  show_company boolean not null default false,
  show_website boolean not null default false,
  approved boolean not null default false,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists feedback_public_order_idx
  on public.feedback (approved, permission_to_publish, featured, created_at desc);

alter table public.feedback enable row level security;

-- The app uses the server-only service-role key for inserts and admin actions.
-- No public client access is granted by this schema.
