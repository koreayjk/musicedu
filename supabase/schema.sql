-- 뮤직에듀 (MusicEdu) initial schema. Run once on an empty Supabase project.

create table tutors (
  id uuid primary key default gen_random_uuid(),
  sample_key text unique,                -- id in seed/tutors.json (samples only)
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
  hourly_rate_krw int check (hourly_rate_krw > 0),
  trial_lesson boolean not null default false,
  trial_minutes int check (trial_minutes > 0),
  career text[] not null default '{}',
  bio text,
  tags text[] not null default '{}',
  languages text[] not null default '{}',
  diploma_verified boolean not null default false,
  photo_url text,
  works jsonb not null default '[]'      -- [{title, role, url}], shown on the profile
    constraint works_is_short_list check (jsonb_typeof(works) = 'array' and jsonb_array_length(works) <= 6),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint sample_key_only_on_samples check (is_sample = (sample_key is not null)),
  constraint samples_are_never_verified check (not (is_sample and (diploma_verified or photo_url is not null))),
  constraint samples_have_no_works check (not is_sample or works = '[]'),
  -- A public profile must have everything the tutor card and page display.
  constraint approved_profile_is_complete check (
    status <> 'approved' or (
      graduation_year is not null and location is not null and lesson_mode is not null
      and hourly_rate_krw is not null and bio is not null
      and (not trial_lesson or trial_minutes is not null)
    )
  )
);

create table lesson_requests (
  id uuid primary key default gen_random_uuid(),
  tutor_id uuid references tutors(id) on delete set null,
  student_name text not null check (length(btrim(student_name)) between 1 and 50),
  contact text not null check (length(btrim(contact)) between 1 and 100), -- 전화번호 또는 카카오톡 ID
  is_minor boolean not null default false,
  guardian_name text check (length(guardian_name) <= 50),
  field text check (length(field) <= 50),                    -- 희망 분야
  goal text check (length(goal) <= 200),                     -- 목표 (입시, 취미 등)
  experience text check (experience in ('none','under1','1to3','over3')), -- 배운 기간
  trial_requested boolean not null default false,            -- 체험 레슨 희망
  preferred_time text check (length(preferred_time) <= 200),
  message text check (length(message) <= 1000),
  privacy_agreed boolean not null check (privacy_agreed),
  status text not null default 'new' check (status in ('new','contacted','matched','closed')),
  admin_note text,
  created_at timestamptz not null default now(),
  constraint minor_needs_guardian check (not is_minor or length(btrim(coalesce(guardian_name, ''))) > 0)
);

create table tutor_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 1 and 50),
  email text not null check (length(email) between 3 and 200),
  phone text check (length(phone) <= 30),
  major text not null check (length(major) <= 100),
  graduation_year int check (graduation_year between 1950 and 2100),
  specialty text check (length(specialty) <= 50),
  career text check (length(career) <= 2000),
  bio text check (length(bio) <= 1000),
  works jsonb not null default '[]'      -- 작업물 [{title, role, url}]
    constraint application_works_is_short_list check (
      jsonb_typeof(works) = 'array' and jsonb_array_length(works) <= 3 and length(works::text) <= 3000),
  proof_file_path text constraint proof_used_once unique check (length(proof_file_path) <= 300), -- "proofs" 비공개 버킷 경로
  privacy_agreed boolean not null check (privacy_agreed),
  status text not null default 'new' check (status in ('new','approved','rejected')),
  created_at timestamptz not null default now()
);

-- 소식: written by operators, plain text only.
create table posts (
  id uuid primary key default gen_random_uuid(),
  is_sample boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published')),
  category text not null check (category in ('admissions','school','scene')),
  school text check (length(school) <= 50),
  title text not null check (length(btrim(title)) between 1 and 100),
  summary text not null check (length(btrim(summary)) between 1 and 200),
  body text not null check (length(btrim(body)) between 1 and 5000),
  field text check (length(field) <= 50),
  photo text check (photo ~ '^[a-z]{1,30}$'), -- id in lib/posts.ts
  source_name text check (length(source_name) <= 100),
  source_url text check (source_url ~ '^https://' and length(source_url) <= 500),
  source_date date,                      -- 원문 발표일
  checked_on date,                       -- 원문을 확인한 날짜
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint source_has_name check ((source_url is null) = (source_name is null)),
  constraint samples_cite_nothing check (not is_sample or source_url is null)
);

create table admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- The application a profile was made from; unique so approving twice makes one tutor.
alter table tutors add column application_id uuid unique references tutor_applications(id) on delete set null;

create index tutors_status_idx on tutors(status);
create index posts_public_idx on posts(status, published_at desc);
create index requests_status_idx on lesson_requests(status, created_at desc);
create index requests_tutor_idx on lesson_requests(tutor_id);

-- Helpers live outside the exposed API schema.
create schema private;
grant usage on schema private to anon, authenticated;

create function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to authenticated;

create function private.proof_exists(path text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from storage.objects where bucket_id = 'proofs' and name = path);
$$;
revoke all on function private.proof_exists(text) from public;
grant execute on function private.proof_exists(text) to anon, authenticated;

create function private.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
create trigger tutors_touch before update on tutors
  for each row execute function private.touch_updated_at();

create function private.touch_post() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  if new.status = 'published' and new.published_at is null then new.published_at := now(); end if;
  return new;
end;
$$;
create trigger posts_touch before insert or update on posts
  for each row execute function private.touch_post();

alter table tutors enable row level security;
alter table posts enable row level security;
alter table lesson_requests enable row level security;
alter table tutor_applications enable row level security;
alter table admins enable row level security;

-- Privileges first, then row policies. Applicants may fill in only the listed
-- columns, so they can never set status or admin_note.
revoke all on tutors, posts, lesson_requests, tutor_applications, admins from anon, authenticated;
grant select on tutors, posts to anon, authenticated;
grant insert, update, delete on tutors, posts to authenticated;
grant insert (tutor_id, student_name, contact, is_minor, guardian_name, field, goal, experience, trial_requested, preferred_time, message, privacy_agreed)
  on lesson_requests to anon, authenticated;
grant select, update, delete on lesson_requests to authenticated;
grant insert (name, email, phone, major, graduation_year, specialty, career, bio, works, proof_file_path, privacy_agreed)
  on tutor_applications to anon, authenticated;
grant select, update, delete on tutor_applications to authenticated;
grant select on admins to authenticated;

-- 누구나: 승인된 튜터만 조회
create policy tutors_public_read on tutors
  for select to anon using (status = 'approved');
create policy tutors_member_read on tutors
  for select to authenticated using (status = 'approved' or (select private.is_admin()));
create policy tutors_admin_insert on tutors
  for insert to authenticated with check ((select private.is_admin()));
create policy tutors_admin_update on tutors
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy tutors_admin_delete on tutors
  for delete to authenticated using ((select private.is_admin()));

-- 누구나: 신청서 작성만 가능, 조회·수정은 운영자만
create policy requests_public_insert on lesson_requests
  for insert to anon, authenticated with check (
    privacy_agreed
    and (tutor_id is null or exists (select 1 from tutors t where t.id = tutor_id and t.status = 'approved'))
  );
create policy requests_admin_read on lesson_requests
  for select to authenticated using ((select private.is_admin()));
create policy requests_admin_update on lesson_requests
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy requests_admin_delete on lesson_requests
  for delete to authenticated using ((select private.is_admin()));

create policy applications_public_insert on tutor_applications
  for insert to anon, authenticated with check (
    privacy_agreed and proof_file_path is not null and private.proof_exists(proof_file_path)
  );
create policy applications_admin_read on tutor_applications
  for select to authenticated using ((select private.is_admin()));
create policy applications_admin_update on tutor_applications
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy applications_admin_delete on tutor_applications
  for delete to authenticated using ((select private.is_admin()));

-- 누구나: 공개된 소식만 조회, 쓰기는 운영자만
create policy posts_public_read on posts
  for select to anon using (status = 'published');
create policy posts_member_read on posts
  for select to authenticated using (status = 'published' or (select private.is_admin()));
create policy posts_admin_insert on posts
  for insert to authenticated with check ((select private.is_admin()));
create policy posts_admin_update on posts
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy posts_admin_delete on posts
  for delete to authenticated using ((select private.is_admin()));

create policy admins_self_read on admins
  for select to authenticated using (user_id = (select auth.uid()));

-- 졸업 증빙: 비공개 버킷, 운영자만 조회·삭제. Applicants can only add a new file
-- under a random name, through a one-time URL signed by the server.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('proofs', 'proofs', false, 10485760, array['application/pdf','image/jpeg','image/png']);
create policy proofs_public_upload on storage.objects
  for insert to anon, authenticated with check (
    bucket_id = 'proofs' and name ~ '^applications/[0-9a-f-]{36}\.(pdf|jpg|png)$'
  );
create policy proofs_admin_read on storage.objects
  for select to authenticated using (bucket_id = 'proofs' and (select private.is_admin()));
create policy proofs_admin_delete on storage.objects
  for delete to authenticated using (bucket_id = 'proofs' and (select private.is_admin()));
