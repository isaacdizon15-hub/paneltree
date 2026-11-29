-- PanelTree PostgreSQL / Supabase Schema
-- Run this in your Supabase SQL Editor to set up the backend database.

create type depth_tier as enum ('fast', 'core', 'completionist');
create type medium_type as enum ('Marvel', 'DC', 'Manga', 'Anime Jump');
create type progress_status as enum ('unread', 'in_progress', 'completed');

-- 1. Reading Trees (Official or User-Forked)
create table if not exists public.trees (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text not null,
  medium medium_type not null,
  is_official boolean not null default true,
  author_id uuid references auth.users(id) on delete set null,
  forked_from_id uuid references public.trees(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Tree Nodes (Issues, Volumes, Arcs, Anime Jump Points)
create table if not exists public.tree_nodes (
  id uuid primary key default gen_random_uuid(),
  tree_id uuid not null references public.trees(id) on delete cascade,
  node_key text not null,
  title text not null,
  issue_range text not null,
  medium medium_type not null,
  universe_tag text,
  min_depth depth_tier not null default 'core',
  summary text not null,
  why_it_matters text,
  pos_x double precision not null default 0,
  pos_y double precision not null default 0,
  digital_links jsonb not null default '[]'::jsonb,
  physical_edition jsonb,
  unique (tree_id, node_key)
);

-- 3. Tree Edges (Prerequisites, Spin-offs, Universe Branches)
create table if not exists public.tree_edges (
  id uuid primary key default gen_random_uuid(),
  tree_id uuid not null references public.trees(id) on delete cascade,
  edge_key text not null,
  source_key text not null,
  target_key text not null,
  label text,
  edge_type text not null default 'main', -- 'main' | 'branch' | 'optional'
  min_depth depth_tier not null default 'core',
  unique (tree_id, edge_key)
);

-- 4. User Reading Progress
create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tree_id uuid not null references public.trees(id) on delete cascade,
  node_key text not null,
  status progress_status not null default 'unread',
  updated_at timestamptz not null default now(),
  unique (user_id, tree_id, node_key)
);

-- 5. Stripe Subscriptions (Free vs Pro $6/mo)
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  plan text not null default 'free', -- 'free' | 'pro'
  status text not null default 'active',
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.trees enable row level security;
alter table public.tree_nodes enable row level security;
alter table public.tree_edges enable row level security;
alter table public.user_progress enable row level security;
alter table public.subscriptions enable row level security;

-- Public read access for official trees
create policy "Official trees are readable by everyone"
  on public.trees for select
  using (is_official = true or auth.uid() = author_id);

create policy "Nodes of visible trees are readable"
  on public.tree_nodes for select
  using (
    exists (
      select 1 from public.trees t
      where t.id = tree_nodes.tree_id
        and (t.is_official = true or t.author_id = auth.uid())
    )
  );

create policy "Edges of visible trees are readable"
  on public.tree_edges for select
  using (
    exists (
      select 1 from public.trees t
      where t.id = tree_edges.tree_id
        and (t.is_official = true or t.author_id = auth.uid())
    )
  );

-- User-owned progress
create policy "Users manage their own progress"
  on public.user_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users read their own subscription"
  on public.subscriptions for select
  using (auth.uid() = user_id);
