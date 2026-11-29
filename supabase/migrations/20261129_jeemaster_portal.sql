-- ==============================================================================
-- JEE MASTER Platform — Announcements, Pinned Resources, Mind Maps, DPP,
-- Books, Authorized Coaching Materials, Giveaways & User Resource Bookmarks
-- Migration Version: 20261129_jeemaster_portal
-- ==============================================================================

-- 1. Editable Announcement Strip
create table if not exists public.jee_announcements (
  id text primary key,
  message text not null,
  link_label text,
  link_url text,
  is_active boolean not null default true,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default timezone('utc'::text, now())
);

-- 2. Admin-Managed Pinned Resources (Orderable Featured Cards)
create table if not exists public.jee_pinned_resources (
  id text primary key,
  title text not null,
  category text not null,
  provider text not null,
  description text not null,
  href text not null,
  is_external boolean not null default false,
  is_pinned boolean not null default true,
  display_order integer not null default 1,
  badge_letter text not null default 'J',
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default timezone('utc'::text, now())
);

-- 3. Mind Maps (Hierarchical Nodes & Edges per Chapter)
create table if not exists public.jee_mind_maps (
  id text primary key,
  chapter_id text not null unique,
  subject text not null check (subject in ('physics', 'chemistry', 'mathematics')),
  title text not null,
  nodes jsonb not null default '[]'::jsonb,
  edges jsonb not null default '[]'::jsonb,
  is_published boolean not null default true,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default timezone('utc'::text, now())
);

-- 4. Daily Practice Problems (DPP Sets & Student Attempts)
create table if not exists public.jee_dpp_sets (
  id text primary key,
  title text not null,
  publication_label text not null, -- e.g. 'Sample Demo Set' or '2026-11-29 Daily Set'
  subject text not null check (subject in ('physics', 'chemistry', 'mathematics', 'mixed')),
  chapter_id text,
  difficulty text not null check (difficulty in ('Easy', 'Moderate', 'Advanced', 'Mixed')),
  estimated_minutes integer not null default 30,
  question_ids jsonb not null default '[]'::jsonb,
  is_sample_demo boolean not null default true,
  is_published boolean not null default true,
  scheduled_date date,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc'::text, now())
);

create table if not exists public.jee_dpp_attempts (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  dpp_id text not null references public.jee_dpp_sets(id) on delete cascade,
  correct_count integer not null default 0,
  incorrect_count integer not null default 0,
  total_questions integer not null default 0,
  timed_mode boolean not null default true,
  answers jsonb not null default '{}'::jsonb,
  completed_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_jee_dpp_attempts_user on public.jee_dpp_attempts(user_id, completed_at desc);

-- 5. Books & Coaching Materials Catalog (Legal Open-Access / Publisher Links / Authorized Admin Materials)
create table if not exists public.jee_study_materials (
  id text primary key,
  kind text not null check (kind in ('book', 'coaching_material')),
  title text not null,
  author_or_provider text not null,
  subject text not null check (subject in ('physics', 'chemistry', 'mathematics', 'pcm')),
  chapter_id text,
  exam_relevance text not null,
  edition_or_year text,
  description text not null,
  resource_type text not null,
  source_attribution text not null,
  availability text not null check (availability in ('open_access', 'external_publisher', 'admin_authorized', 'unavailable')),
  access_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now())
);

-- 6. Giveaways & Community Announcements
create table if not exists public.jee_giveaways (
  id text primary key,
  title text not null,
  description text not null,
  start_date date not null,
  end_date date not null,
  eligibility text not null,
  rules text not null,
  status text not null check (status in ('upcoming', 'active', 'ended')),
  entry_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default timezone('utc'::text, now())
);

-- 7. User Bookmarks & Reading Lists across Notes, Formulas, Mind Maps & Books
create table if not exists public.jee_user_resource_bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  resource_type text not null check (resource_type in ('note', 'formula', 'book', 'coaching_material', 'mind_map')),
  resource_id text not null,
  is_favorite boolean not null default true,
  in_reading_list boolean not null default false,
  updated_at timestamptz not null default timezone('utc'::text, now()),
  unique (user_id, resource_type, resource_id)
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ==============================================================================

alter table public.jee_announcements enable row level security;
alter table public.jee_pinned_resources enable row level security;
alter table public.jee_mind_maps enable row level security;
alter table public.jee_dpp_sets enable row level security;
alter table public.jee_dpp_attempts enable row level security;
alter table public.jee_study_materials enable row level security;
alter table public.jee_giveaways enable row level security;
alter table public.jee_user_resource_bookmarks enable row level security;

-- Public reads for published catalog/announcements
create policy "Public read jee announcements" on public.jee_announcements for select using (is_active = true);
create policy "Public read jee pinned resources" on public.jee_pinned_resources for select using (true);
create policy "Public read published mind maps" on public.jee_mind_maps for select using (is_published = true);
create policy "Public read published dpp sets" on public.jee_dpp_sets for select using (is_published = true);
create policy "Public read published study materials" on public.jee_study_materials for select using (is_published = true);
create policy "Public read published giveaways" on public.jee_giveaways for select using (is_published = true);

-- Strictly user-scoped DPP attempts & bookmarks
create policy "Users manage own dpp attempts"
  on public.jee_dpp_attempts for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage own resource bookmarks"
  on public.jee_user_resource_bookmarks for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
