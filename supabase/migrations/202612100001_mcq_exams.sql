-- BD Nursing Jobs: MCQ examination module
-- Run this file in Supabase SQL Editor before publishing the feature.

create extension if not exists pgcrypto;

create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  duration_minutes integer not null default 20 check (duration_minutes between 1 and 300),
  marks_per_question numeric(6,2) not null default 1 check (marks_per_question >= 0),
  negative_mark numeric(6,2) not null default 0 check (negative_mark >= 0),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.exam_questions (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.exams(id) on delete cascade,
  question_text text not null,
  option_a text not null,
  option_b text not null,
  option_c text not null,
  option_d text not null,
  correct_option text not null check (correct_option in ('a','b','c','d')),
  explanation text,
  sort_order integer not null default 0
);

create table if not exists public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.exams(id) on delete cascade,
  candidate_name text not null,
  candidate_phone text not null,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  score numeric(8,2),
  correct_count integer,
  wrong_count integer,
  unanswered_count integer,
  total_questions integer not null,
  time_taken_seconds integer
);

create index if not exists exam_questions_exam_order_idx on public.exam_questions(exam_id, sort_order);
create index if not exists exam_attempts_exam_created_idx on public.exam_attempts(exam_id, started_at desc);

alter table public.exams enable row level security;
alter table public.exam_questions enable row level security;
alter table public.exam_attempts enable row level security;

drop policy if exists "Public can read published exams" on public.exams;
create policy "Public can read published exams" on public.exams
  for select to anon, authenticated using (is_published = true);

-- No public policies are created for questions or attempts. Correct answers
-- are only returned by the SECURITY DEFINER submission function.

create or replace function public.start_mcq_exam(
  p_exam_id uuid,
  p_candidate_name text,
  p_candidate_phone text
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_exam public.exams%rowtype;
  v_attempt_id uuid;
  v_questions jsonb;
  v_count integer;
begin
  if length(trim(coalesce(p_candidate_name,''))) < 2 then
    raise exception 'নাম সঠিকভাবে লিখুন';
  end if;
  if length(regexp_replace(coalesce(p_candidate_phone,''), '\\D', '', 'g')) < 10 then
    raise exception 'সঠিক মোবাইল নম্বর লিখুন';
  end if;

  select * into v_exam from public.exams where id = p_exam_id and is_published = true;
  if not found then raise exception 'পরীক্ষাটি পাওয়া যায়নি বা বন্ধ আছে'; end if;

  select count(*) into v_count from public.exam_questions where exam_id = p_exam_id;
  if v_count = 0 then raise exception 'এই পরীক্ষায় এখনো প্রশ্ন যোগ করা হয়নি'; end if;

  insert into public.exam_attempts(exam_id,candidate_name,candidate_phone,total_questions)
  values(p_exam_id,trim(p_candidate_name),trim(p_candidate_phone),v_count)
  returning id into v_attempt_id;

  select jsonb_agg(jsonb_build_object(
    'id',q.id,'question_text',q.question_text,
    'options',jsonb_build_array(
      jsonb_build_object('key','a','text',q.option_a),
      jsonb_build_object('key','b','text',q.option_b),
      jsonb_build_object('key','c','text',q.option_c),
      jsonb_build_object('key','d','text',q.option_d)
    )
  ) order by q.sort_order, q.id)
  into v_questions from public.exam_questions q where q.exam_id = p_exam_id;

  return jsonb_build_object(
    'attempt_id',v_attempt_id,
    'title',v_exam.title,
    'duration_minutes',v_exam.duration_minutes,
    'marks_per_question',v_exam.marks_per_question,
    'negative_mark',v_exam.negative_mark,
    'questions',v_questions
  );
end;
$$;

create or replace function public.submit_mcq_exam(
  p_attempt_id uuid,
  p_answers jsonb,
  p_time_taken_seconds integer default 0
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_attempt public.exam_attempts%rowtype;
  v_exam public.exams%rowtype;
  v_correct integer := 0;
  v_wrong integer := 0;
  v_unanswered integer := 0;
  v_score numeric(8,2);
  v_total integer;
begin
  select * into v_attempt from public.exam_attempts where id = p_attempt_id for update;
  if not found then raise exception 'পরীক্ষার তথ্য পাওয়া যায়নি'; end if;
  if v_attempt.submitted_at is not null then raise exception 'এই পরীক্ষা আগেই জমা হয়েছে'; end if;

  select * into v_exam from public.exams where id = v_attempt.exam_id;
  select count(*) into v_total from public.exam_questions where exam_id = v_attempt.exam_id;

  select
    count(*) filter (where lower(coalesce(a.value->>'selected_option','')) = q.correct_option),
    count(*) filter (where coalesce(a.value->>'selected_option','') <> '' and lower(a.value->>'selected_option') <> q.correct_option),
    count(*) filter (where coalesce(a.value->>'selected_option','') = '')
  into v_correct, v_wrong, v_unanswered
  from public.exam_questions q
  left join lateral (
    select value from jsonb_array_elements(coalesce(p_answers,'[]'::jsonb)) value
    where value->>'question_id' = q.id::text
    limit 1
  ) a on true
  where q.exam_id = v_attempt.exam_id;

  v_score := greatest(0, (v_correct * v_exam.marks_per_question) - (v_wrong * v_exam.negative_mark));

  update public.exam_attempts
  set submitted_at=now(), score=v_score, correct_count=v_correct,
      wrong_count=v_wrong, unanswered_count=v_unanswered,
      total_questions=v_total,
      time_taken_seconds=greatest(0,coalesce(p_time_taken_seconds,0))
  where id=p_attempt_id;

  return jsonb_build_object(
    'score',v_score,'correct',v_correct,'wrong',v_wrong,
    'unanswered',v_unanswered,'total',v_total,
    'total_marks',v_total*v_exam.marks_per_question
  );
end;
$$;

revoke all on function public.start_mcq_exam(uuid,text,text) from public;
revoke all on function public.submit_mcq_exam(uuid,jsonb,integer) from public;
grant execute on function public.start_mcq_exam(uuid,text,text) to anon, authenticated;
grant execute on function public.submit_mcq_exam(uuid,jsonb,integer) to anon, authenticated;
