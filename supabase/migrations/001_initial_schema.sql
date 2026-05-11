create extension if not exists "pgcrypto";

create table if not exists players (
  id uuid primary key,
  slug text not null unique,
  name text not null,
  nationality text not null,
  role text not null,
  batting_style text not null,
  bowling_style text not null,
  active_from integer not null,
  active_to integer not null,
  teams text[] not null default '{}',
  traits text[] not null default '{}',
  achievements text[] not null default '{}',
  stats jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists questions (
  id text primary key,
  question_key text not null unique,
  prompt text not null,
  rationale text not null,
  config jsonb not null,
  tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  id uuid primary key,
  status text not null,
  state jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists answers (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references sessions(id) on delete cascade,
  question_key text not null,
  answer text not null,
  turn_number integer not null,
  top_candidates jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists predictions (
  id uuid primary key,
  session_id uuid not null references sessions(id) on delete cascade,
  guessed_player_slug text not null,
  confidence numeric(8, 6) not null,
  is_final boolean not null default false,
  reasoning jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists feedback (
  id uuid primary key,
  session_id uuid not null references sessions(id) on delete cascade,
  predicted_player_slug text not null,
  actual_player_slug text not null,
  outcome text not null,
  notes text not null default '',
  answer_history jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists analytics (
  id uuid primary key,
  metric_type text not null,
  entity_key text not null,
  metric_value numeric(12, 4) not null default 1,
  metadata jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_players_slug on players(slug);
create index if not exists idx_players_role on players(role);
create index if not exists idx_sessions_status on sessions(status);
create index if not exists idx_answers_session_id on answers(session_id);
create index if not exists idx_answers_question_key on answers(question_key);
create index if not exists idx_predictions_session_id on predictions(session_id);
create index if not exists idx_feedback_actual_player_slug on feedback(actual_player_slug);
create index if not exists idx_analytics_metric_type on analytics(metric_type);
create index if not exists idx_analytics_entity_key on analytics(entity_key);
