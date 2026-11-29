-- ==============================================================================
-- AzurLearn — JEE MASTERY PYQ Portal, Verified Papers, Tagging & Analytics Schema
-- Migration Version: 20261128_pyq_portal
-- ==============================================================================

-- 1. Historical Exam Papers (JEE Main 50+ shifts & JEE Advanced 30 Paper 1/2 sets)
create table if not exists public.pyq_papers (
  id text primary key,
  exam text not null check (exam in ('JEE Main', 'JEE Advanced')),
  exam_year integer not null check (exam_year >= 2002 and exam_year <= 2030),
  exam_date date,
  session_label text not null, -- e.g. 'January Session', 'April Session', 'Paper 1', 'Paper 2'
  shift_label text not null,   -- e.g. 'Shift 1', 'Shift 2', 'Paper 1'
  paper_slug text not null,    -- URL slug e.g. '2025-01-28-shift-1' or 'paper-1'
  paper_type text not null default 'B.E./B.Tech (Paper 1)',
  pattern_summary text not null,
  duration_minutes integer not null default 180 check (duration_minutes > 0),
  expected_questions integer not null check (expected_questions > 0),
  imported_questions integer not null default 0 check (imported_questions >= 0),
  subject_allocation jsonb not null default '{"physics":0,"chemistry":0,"mathematics":0}'::jsonb,
  max_marks integer not null check (max_marks > 0),
  marking_rules jsonb not null default '{}'::jsonb,
  official_source_url text,
  official_source_ref text not null,
  completeness_status text not null default 'awaiting_verification' check (
    completeness_status in (
      'complete_verified',
      'partially_imported',
      'awaiting_verification',
      'source_linked_unavailable'
    )
  ),
  is_published boolean not null default false,
  paired_paper_id text references public.pyq_papers(id) on delete set null,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  unique (exam, exam_year, paper_slug)
);

create index if not exists idx_pyq_papers_exam_year on public.pyq_papers(exam, exam_year desc);
create index if not exists idx_pyq_papers_status on public.pyq_papers(completeness_status, is_published);

-- 2. Paper Sections (supports historical JEE Main Section A/B optional rules & JEE Adv Paper sections)
create table if not exists public.pyq_paper_sections (
  id text primary key,
  paper_id text not null references public.pyq_papers(id) on delete cascade,
  subject text not null check (subject in ('physics', 'chemistry', 'mathematics')),
  section_name text not null,
  question_type text not null check (question_type in ('scq', 'mcq_multi', 'numerical', 'integer', 'match')),
  total_questions integer not null check (total_questions > 0),
  attempt_limit integer, -- null = attempt all; e.g. 5 out of 10 in JEE Main 2021-2024 Sec B
  marks_correct numeric(6,2) not null default 4,
  marks_incorrect numeric(6,2) not null default -1,
  partial_marking_rule text,
  display_order integer not null default 1
);

create index if not exists idx_pyq_sections_paper on public.pyq_paper_sections(paper_id, display_order);

-- 3. Verified PYQ Questions with Provenance & Review Status
create table if not exists public.pyq_questions (
  id text primary key,
  paper_id text not null references public.pyq_papers(id) on delete cascade,
  section_id text references public.pyq_paper_sections(id) on delete set null,
  exam text not null check (exam in ('JEE Main', 'JEE Advanced')),
  exam_year integer not null,
  exam_date date,
  shift_label text not null,
  original_question_number integer not null check (original_question_number > 0),
  subject text not null check (subject in ('physics', 'chemistry', 'mathematics')),
  chapter_id text not null,
  topic_id text not null,
  subtopic text,
  question_format text not null check (question_format in ('scq', 'mcq_multi', 'numerical', 'integer', 'match')),
  difficulty text not null default 'Moderate' check (difficulty in ('Easy', 'Moderate', 'Advanced')),
  stem text not null,
  options jsonb, -- array of option strings
  correct_indices jsonb, -- array of 0-based indices for SCQ / MCQ
  numerical_answer numeric(14,4),
  numerical_tolerance numeric(10,4) default 0.01,
  symbolic_answer text,
  marks_correct numeric(6,2) not null default 4,
  marks_incorrect numeric(6,2) not null default -1,
  solution_steps jsonb not null default '[]'::jsonb,
  final_answer_label text not null,
  source_reference text not null,
  source_hash text, -- prevents duplicate imports across papers
  verification_status text not null default 'imported' check (
    verification_status in (
      'imported',
      'parsed',
      'tagged',
      'answer_key_verified',
      'solution_reviewed',
      'published'
    )
  ),
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  unique (paper_id, original_question_number)
);

create index if not exists idx_pyq_questions_paper on public.pyq_questions(paper_id, original_question_number);
create index if not exists idx_pyq_questions_chapter_topic on public.pyq_questions(subject, chapter_id, topic_id);
create index if not exists idx_pyq_questions_status on public.pyq_questions(verification_status);
create unique index if not exists idx_pyq_questions_source_hash on public.pyq_questions(source_hash) where source_hash is not null;

-- 4. Multi-Topic Question Taxonomy Tags
create table if not exists public.pyq_question_topic_tags (
  id uuid primary key default gen_random_uuid(),
  question_id text not null references public.pyq_questions(id) on delete cascade,
  subject text not null check (subject in ('physics', 'chemistry', 'mathematics')),
  chapter_id text not null,
  topic_id text not null,
  subtopic text,
  is_primary boolean not null default false,
  tag_status text not null default 'approved' check (tag_status in ('ai_suggested', 'approved', 'rejected')),
  approved_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc'::text, now()),
  unique (question_id, chapter_id, topic_id)
);

create index if not exists idx_pyq_tags_chapter_topic on public.pyq_question_topic_tags(chapter_id, topic_id);

-- 5. Server-Authoritative Test Attempts (Immutable Snapshot on Finalize)
create table if not exists public.pyq_test_attempts (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  paper_id text references public.pyq_papers(id) on delete set null,
  mode text not null check (mode in ('full_paper', 'subject', 'chapter', 'topic', 'wrong_retry')),
  timed_mode boolean not null default true,
  title text not null,
  exam text not null check (exam in ('JEE Main', 'JEE Advanced')),
  status text not null default 'in_progress' check (status in ('in_progress', 'completed', 'abandoned')),
  duration_seconds integer not null default 10800,
  started_at timestamptz not null default timezone('utc'::text, now()),
  expires_at timestamptz,
  submitted_at timestamptz,
  total_questions integer not null default 0,
  attempted_count integer not null default 0,
  correct_count integer not null default 0,
  incorrect_count integer not null default 0,
  unanswered_count integer not null default 0,
  score numeric(8,2) not null default 0,
  max_score numeric(8,2) not null default 0,
  accuracy_pct integer not null default 0 check (accuracy_pct >= 0 and accuracy_pct <= 100),
  time_spent_seconds integer not null default 0,
  subject_breakdown jsonb not null default '[]'::jsonb,
  question_snapshot jsonb not null default '[]'::jsonb, -- preserves exact scoring snapshot
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create index if not exists idx_pyq_attempts_user on public.pyq_test_attempts(user_id, started_at desc);
create index if not exists idx_pyq_attempts_paper on public.pyq_test_attempts(paper_id, status);

-- 6. Attempt Answers (Autosave + Per-Question Telemetry)
create table if not exists public.pyq_attempt_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id text not null references public.pyq_test_attempts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  chapter_id text not null,
  topic_id text not null,
  subject text not null check (subject in ('physics', 'chemistry', 'mathematics')),
  palette_state text not null default 'not_visited' check (
    palette_state in (
      'not_visited',
      'not_answered',
      'answered',
      'marked_for_review',
      'answered_and_marked'
    )
  ),
  selected_indices jsonb,
  numerical_value numeric(14,4),
  is_correct boolean,
  marks_obtained numeric(6,2) not null default 0,
  time_spent_seconds integer not null default 0,
  answered_at timestamptz not null default timezone('utc'::text, now()),
  unique (attempt_id, question_id)
);

create index if not exists idx_pyq_attempt_answers_user_q on public.pyq_attempt_answers(user_id, question_id);

-- 7. Bookmarks & Revision Queue
create table if not exists public.pyq_bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  chapter_id text not null,
  topic_id text not null,
  subject text not null check (subject in ('physics', 'chemistry', 'mathematics')),
  personal_note text not null default '',
  in_retry_queue boolean not null default false,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  unique (user_id, question_id)
);

-- 8. Pre-Aggregated Student Chapter & Topic Stats
create table if not exists public.pyq_student_chapter_stats (
  user_id uuid not null references auth.users(id) on delete cascade,
  chapter_id text not null,
  subject text not null check (subject in ('physics', 'chemistry', 'mathematics')),
  unique_questions_attempted integer not null default 0,
  total_attempts integer not null default 0,
  correct_attempts integer not null default 0,
  incorrect_attempts integer not null default 0,
  accuracy_pct integer,
  avg_time_seconds integer not null default 0,
  status_label text not null default 'Insufficient Data' check (
    status_label in ('Strong', 'Improving', 'Needs Practice', 'Weak', 'Insufficient Data')
  ),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  primary key (user_id, chapter_id)
);

create table if not exists public.pyq_student_topic_stats (
  user_id uuid not null references auth.users(id) on delete cascade,
  chapter_id text not null,
  topic_id text not null,
  subject text not null check (subject in ('physics', 'chemistry', 'mathematics')),
  unique_questions_attempted integer not null default 0,
  total_attempts integer not null default 0,
  correct_attempts integer not null default 0,
  incorrect_attempts integer not null default 0,
  accuracy_pct integer,
  avg_time_seconds integer not null default 0,
  status_label text not null default 'Insufficient Data' check (
    status_label in ('Strong', 'Improving', 'Needs Practice', 'Weak', 'Insufficient Data')
  ),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  primary key (user_id, chapter_id, topic_id)
);

-- 9. Admin Content Import Jobs & Review Logs
create table if not exists public.pyq_content_import_jobs (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id) on delete cascade,
  paper_id text references public.pyq_papers(id) on delete set null,
  source_name text not null,
  format text not null check (format in ('json', 'csv')),
  status text not null default 'pending' check (status in ('pending', 'completed', 'partial', 'failed')),
  total_records integer not null default 0,
  imported_records integer not null default 0,
  skipped_duplicates integer not null default 0,
  errors jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default timezone('utc'::text, now())
);

create table if not exists public.pyq_content_review_logs (
  id uuid primary key default gen_random_uuid(),
  reviewer_id uuid not null references auth.users(id) on delete cascade,
  entity_type text not null check (entity_type in ('paper', 'question', 'tag')),
  entity_id text not null,
  from_status text,
  to_status text not null,
  notes text,
  created_at timestamptz not null default timezone('utc'::text, now())
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ==============================================================================

alter table public.pyq_papers enable row level security;
alter table public.pyq_paper_sections enable row level security;
alter table public.pyq_questions enable row level security;
alter table public.pyq_question_topic_tags enable row level security;
alter table public.pyq_test_attempts enable row level security;
alter table public.pyq_attempt_answers enable row level security;
alter table public.pyq_bookmarks enable row level security;
alter table public.pyq_student_chapter_stats enable row level security;
alter table public.pyq_student_topic_stats enable row level security;
alter table public.pyq_content_import_jobs enable row level security;
alter table public.pyq_content_review_logs enable row level security;

-- Public read access for published papers & verified questions
drop policy if exists "Public can read pyq papers" on public.pyq_papers;
create policy "Public can read pyq papers"
  on public.pyq_papers for select using (true);

drop policy if exists "Public can read pyq sections" on public.pyq_paper_sections;
create policy "Public can read pyq sections"
  on public.pyq_paper_sections for select using (true);

drop policy if exists "Public can read published pyq questions" on public.pyq_questions;
create policy "Public can read published pyq questions"
  on public.pyq_questions for select using (verification_status in ('answer_key_verified', 'solution_reviewed', 'published'));

drop policy if exists "Public can read approved pyq tags" on public.pyq_question_topic_tags;
create policy "Public can read approved pyq tags"
  on public.pyq_question_topic_tags for select using (tag_status = 'approved');

-- Strictly private student attempt, answer, bookmark, and analytics tables
drop policy if exists "Users manage own pyq attempts" on public.pyq_test_attempts;
create policy "Users manage own pyq attempts"
  on public.pyq_test_attempts for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own pyq answers" on public.pyq_attempt_answers;
create policy "Users manage own pyq answers"
  on public.pyq_attempt_answers for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own pyq bookmarks" on public.pyq_bookmarks;
create policy "Users manage own pyq bookmarks"
  on public.pyq_bookmarks for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own pyq chapter stats" on public.pyq_student_chapter_stats;
create policy "Users manage own pyq chapter stats"
  on public.pyq_student_chapter_stats for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own pyq topic stats" on public.pyq_student_topic_stats;
create policy "Users manage own pyq topic stats"
  on public.pyq_student_topic_stats for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Admin-only tables (service_role or explicit admin role via profiles)
drop policy if exists "Admins view import jobs" on public.pyq_content_import_jobs;
create policy "Admins view import jobs"
  on public.pyq_content_import_jobs for select to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'owner')
    )
  );

drop policy if exists "Admins view review logs" on public.pyq_content_review_logs;
create policy "Admins view review logs"
  on public.pyq_content_review_logs for select to authenticated
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('admin', 'owner')
    )
  );
