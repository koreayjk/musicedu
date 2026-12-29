-- 뮤직에듀 (MusicEdu) 초기 스키마
-- Supabase SQL Editor 또는 마이그레이션으로 실행

create extension if not exists "pgcrypto";

create table if not exists tutors (
  id uuid primary key default gen_random_uuid(),
  sample_key text unique,                -- seed/tutors.json 의 id (샘플 전용)
  is_sample boolean not null default false,
  status text not null default 'pending' check (status in ('pending','approved','hidden')),
  name text not null,
  name_en text,
  school text not null default 'Berklee College of Music',
  major text not null,
  specialty text not null,
  graduation_year int,
  location text,
  lesson_mode text check (lesson_mode in ('대면','온라인','대면+온라인')),
  subjects text[] not null default '{}',
  target_students text[] not null default '{}',
  hourly_rate_krw int,
  trial_lesson boolean not null default false,
  trial_minutes int,
  career text[] not null default '{}',
  bio text,
  tags text[] not null default '{}',
  languages text[] not null default '{}',
  diploma_verified boolean not null default false,
  photo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists lesson_requests (
  id uuid primary key default gen_random_uuid(),
  tutor_id uuid references tutors(id) on delete set null,
  student_name text not null,
  contact text not null,                 -- 전화번호 또는 카카오톡 ID
  is_minor boolean not null default false,
  guardian_name text,
  field text,                            -- 희망 분야
  goal text,                             -- 목표 (입시, 취미 등)
  preferred_time text,
  message text,
  privacy_agreed boolean not null default false,
  status text not null default 'new' check (status in ('new','contacted','matched','closed')),
  admin_note text,
  created_at timestamptz not null default now()
);

create table if not exists tutor_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  major text not null,
  graduation_year int,
  specialty text,
  career text,
  bio text,
  proof_file_path text,                  -- Storage 비공개 버킷 경로
  status text not null default 'new' check (status in ('new','approved','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- RLS
alter table tutors enable row level security;
alter table lesson_requests enable row level security;
alter table tutor_applications enable row level security;
alter table admins enable row level security;

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

-- 누구나: 승인된 튜터만 조회
create policy tutors_public_read on tutors
  for select using (status = 'approved');
create policy tutors_admin_all on tutors
  for all using (is_admin()) with check (is_admin());

-- 누구나: 신청서 작성만 가능, 조회는 운영자만
create policy requests_public_insert on lesson_requests
  for insert with check (privacy_agreed = true);
create policy requests_admin_all on lesson_requests
  for all using (is_admin()) with check (is_admin());

create policy applications_public_insert on tutor_applications
  for insert with check (true);
create policy applications_admin_all on tutor_applications
  for all using (is_admin()) with check (is_admin());

create policy admins_self_read on admins
  for select using (user_id = auth.uid());

create index if not exists tutors_status_idx on tutors(status);
create index if not exists tutors_major_idx on tutors(major);
create index if not exists requests_status_idx on lesson_requests(status, created_at desc);
