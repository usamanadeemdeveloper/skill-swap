-- Tables, constraints and indexes. See docs/database-design.md.

create schema if not exists private;

create type public.user_role as enum ('student', 'admin', 'super_admin');
create type public.skill_kind as enum ('offered', 'wanted');
create type public.skill_level as enum ('beginner', 'intermediate', 'advanced');
create type public.exchange_status as enum ('pending', 'accepted', 'rejected', 'cancelled', 'completed');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 80),
  department text check (char_length(department) between 2 and 80),
  semester smallint check (semester between 1 and 12),
  bio text check (char_length(bio) <= 500),
  avatar_url text check (avatar_url like 'https://%'),
  role public.user_role not null default 'student',
  email_notifications boolean not null default true,
  suspended_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index profiles_single_super_admin on public.profiles (role) where role = 'super_admin';

create table public.categories (
  id smallint generated always as identity primary key,
  name text not null unique check (char_length(name) between 2 and 50),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create table public.skills (
  id integer generated always as identity primary key,
  category_id smallint not null references public.categories (id) on delete restrict,
  name text not null unique check (char_length(name) between 1 and 60),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create index skills_category_id_idx on public.skills (category_id);

-- The primary key also stops a student from offering and wanting the same skill.
create table public.profile_skills (
  profile_id uuid not null references public.profiles (id) on delete cascade,
  skill_id integer not null references public.skills (id) on delete restrict,
  kind public.skill_kind not null,
  level public.skill_level not null default 'beginner',
  primary key (profile_id, skill_id)
);

create index profile_skills_lookup_idx on public.profile_skills (skill_id, kind, profile_id);

create table public.exchanges (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references public.profiles (id) on delete restrict,
  status public.exchange_status not null default 'pending',
  message text check (char_length(message) <= 500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index exchanges_created_by_idx on public.exchanges (created_by);

create table public.exchange_lessons (
  id uuid primary key default gen_random_uuid(),
  exchange_id uuid not null references public.exchanges (id) on delete cascade,
  teacher_id uuid not null references public.profiles (id) on delete restrict,
  learner_id uuid not null references public.profiles (id) on delete restrict,
  skill_id integer not null references public.skills (id) on delete restrict,
  accepted_at timestamptz,
  completed_at timestamptz,
  last_read_at timestamptz,
  learning_plan jsonb,
  check (teacher_id <> learner_id),
  unique (exchange_id, teacher_id),
  unique (exchange_id, learner_id)
);

create index exchange_lessons_teacher_idx on public.exchange_lessons (teacher_id, exchange_id);
create index exchange_lessons_learner_idx on public.exchange_lessons (learner_id, exchange_id);
create index exchange_lessons_skill_idx on public.exchange_lessons (skill_id);

create table public.messages (
  id bigint generated always as identity primary key,
  exchange_id uuid not null references public.exchanges (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete restrict,
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index messages_exchange_idx on public.messages (exchange_id, id);
create index messages_sender_idx on public.messages (sender_id);

create table public.reviews (
  lesson_id uuid primary key references public.exchange_lessons (id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  comment text check (char_length(comment) <= 500),
  created_at timestamptz not null default now()
);

create table public.rate_limits (
  key text primary key,
  request_count integer not null,
  window_ends_at timestamptz not null
);

create function private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_touch before update on public.profiles
  for each row execute function private.touch_updated_at();
create trigger exchanges_touch before update on public.exchanges
  for each row execute function private.touch_updated_at();

-- Every new account, by email or Google, gets a student profile.
create function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_name text := btrim(coalesce(
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name',
    ''
  ));
  v_avatar text := new.raw_user_meta_data ->> 'avatar_url';
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    case when char_length(v_name) >= 2 then left(v_name, 80) else 'New student' end,
    case when v_avatar like 'https://%' then v_avatar end
  );
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function private.handle_new_user();
