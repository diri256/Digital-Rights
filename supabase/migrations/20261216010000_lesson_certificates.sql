-- Lesson-specific applications. Keep existing requests and physical training records intact.
create table public.certificate_lessons (
  lesson_id text primary key,
  title text not null,
  questions jsonb not null check (jsonb_array_length(questions) = 4),
  answer_key text not null check (answer_key ~ '^[01]{4}$')
);
alter table public.certificate_lessons enable row level security;
revoke all on public.certificate_lessons from public, anon, authenticated;
grant select(lesson_id,title,questions) on public.certificate_lessons to authenticated;
create policy "Read lesson assessments" on public.certificate_lessons for select to authenticated using (true);

insert into public.certificate_lessons values
  ('privacy', 'Online Privacy & Data Protection', '[["An app asks for contacts it does not need.","Allow access","Deny access"],["Which is personal data?","Your phone number","A weather forecast"],["Before posting a group photo, what should you do?","Tag everyone","Ask permission"],["A company stores your name incorrectly.","Ask it to correct the record","Publish your ID online"]]', '1010'),
  ('cybersecurity', 'Cybersecurity Fundamentals', '[["How should you protect each account?","Use a unique passphrase","Reuse one password"],["An unexpected link asks you to sign in.","Follow the link","Open the official app yourself"],["What adds protection beyond a password?","Two-factor authentication","A public username"],["Why install security updates?","To replace backups","To fix known weaknesses"]]', '0101'),
  ('governance', 'Internet Governance', '[["Who contributes to internet governance?","Only network providers","Governments, businesses and communities"],["Where can citizens comment on a draft policy?","A private password form","A public consultation"],["What is a draft policy?","A proposal that may change","A final court decision"],["How can you check a consultation deadline?","Read the official notice","Assume it never closes"]]', '1100'),
  ('ai', 'Artificial Intelligence & Policy', '[["What should you do with an AI-generated claim?","Check reliable sources","Assume it is true"],["What can cause unfair AI results?","A larger screen","Biased training data"],["What should you remove before sharing a document with a public AI tool?","The page numbers","Private personal details"],["Who should review a high-impact AI decision?","An accountable person","Nobody"]]', '0110'),
  ('rights', 'Digital Rights & Freedoms', '[["Does privacy matter online?","Only on private Wi-Fi","Yes, including on social media"],["How can you disagree safely?","Discuss the issue","Publish a private address"],["Someone harasses you online.","Block and report them","Harass them back"],["Before sharing a private message, what should you do?","Post it publicly","Ask permission"]]', '1001'),
  ('scams', 'Online Scams & Fraud Prevention', '[["A caller asks for your PIN.","Hang up","Read it aloud"],["A stranger offers a prize for an upfront fee.","Verify independently","Pay immediately"],["A friend urgently requests money by text.","Send it now","Call their usual number"],["What helps you report a scam?","Deleting all records","Keeping transaction references"]]', '0011'),
  ('identity', 'Digital Identity & Citizenship', '[["What contributes to your digital footprint?","Only your device model","Your posts and comments"],["An account is pretending to be you.","Report the impersonation","Share your password"],["Who should see a private post?","Everyone","Your intended audience"],["You finish on a shared computer.","Leave the account open","Sign out"]]', '1011'),
  ('mobile-money', 'Mobile Money & Financial Privacy', '[["Before confirming a payment, check what?","Recipient and amount","Only the time"],["A stranger sends a payment screenshot.","Treat it as proof","Check your own account"],["Who should know your mobile money PIN?","Only you","Every agent"],["Your SIM stops working unexpectedly.","Contact the provider directly","Ignore it for a week"]]', '0100'),
  ('misinformation', 'Misinformation & Media Literacy', '[["A headline makes a surprising claim.","Forward it immediately","Check the original report"],["Why check a photo’s date?","To measure its size","Old photos can mislead"],["What strengthens a claim?","Independent evidence","Many reposts"],["You shared a false story.","Leave it uncorrected","Post a correction"]]', '1101');

alter table public.lesson_progress drop constraint lesson_progress_lesson_id_check,
  add foreign key (lesson_id) references public.certificate_lessons(lesson_id);
alter table public.certificate_requests add column lesson_id text references public.certificate_lessons(lesson_id);
drop index public.certificate_requests_one_active_online_idx;
create unique index certificate_requests_one_active_online_idx
  on public.certificate_requests(user_id,coalesce(lesson_id,''))
  where pathway='online' and status in ('pending','under_review','approved','issued');

-- Retire the old blanket application endpoint, leaving historical reviews available.
drop function public.request_diri_certificate(text);
drop function private.request_diri_certificate(text);

create function private.request_lesson_certificate(p_lesson_id text, p_full_learner_name text, p_answers text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  learner uuid := auth.uid();
  lesson public.certificate_lessons%rowtype;
  application uuid;
  correct integer;
begin
  if learner is null or coalesce(length(trim(p_full_learner_name)),0) not between 2 and 120 then
    raise exception 'Sign in and enter your full name.';
  end if;
  select * into lesson from public.certificate_lessons where lesson_id=p_lesson_id;
  if not found or not exists (
    select 1 from public.lesson_progress where user_id=learner and lesson_id=p_lesson_id and status='completed'
  ) then raise exception 'Complete the selected lesson first.'; end if;
  if coalesce(p_answers,'') !~ '^[01]{4}$' then raise exception 'Answer all four questions.'; end if;
  select count(*) into correct from generate_series(1,4) i
    where substr(p_answers,i,1)=substr(lesson.answer_key,i,1);
  if correct*25 < 70 then
    raise exception 'You scored % out of 4. Review the lesson and try again. You need at least 3.',correct;
  end if;
  insert into public.certificate_requests(user_id,pathway,lesson_id,certificate_title,full_learner_name,eligibility_snapshot)
  values(learner,'online',lesson.lesson_id,lesson.title,trim(p_full_learner_name),
    jsonb_build_object('completed_lessons',1,'required_lessons',1,'assessment_passed',true,
      'score',correct,'total_questions',4,'pass_percentage',70,'checked_at',now()))
  on conflict do nothing returning id into application;
  if application is null then
    select id into application from public.certificate_requests
    where user_id=learner and lesson_id=p_lesson_id and pathway='online'
      and status in ('pending','under_review','approved','issued');
  end if;
  return application;
end;
$$;
create function public.request_lesson_certificate(p_lesson_id text, p_full_learner_name text, p_answers text)
returns uuid language sql security invoker set search_path = '' as $$
  select private.request_lesson_certificate(p_lesson_id,p_full_learner_name,p_answers);
$$;
revoke all on function private.request_lesson_certificate(text,text,text), public.request_lesson_certificate(text,text,text) from public,anon;
grant execute on function private.request_lesson_certificate(text,text,text), public.request_lesson_certificate(text,text,text) to authenticated;

create or replace function private.review_diri_certificate_request(
  p_request_id uuid,
  p_decision text,
  p_review_notes text default null
)
returns table (
  request_id uuid,
  request_status text,
  certificate_id uuid,
  certificate_number text
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_admin_id uuid := (select auth.uid());
  v_request public.certificate_requests%rowtype;
  v_certificate public.certificates%rowtype;
  v_completed_lessons integer;
  v_assessment_passed boolean;
  v_number text;
begin
  if v_admin_id is null or not (select private.diri_is_admin()) then
    raise exception 'Only a DIRI administrator can review certificate requests.';
  end if;

  if p_decision not in ('review', 'approve', 'reject') then
    raise exception 'Decision must be review, approve or reject.';
  end if;

  select cr.* into v_request
  from public.certificate_requests cr
  where cr.id = p_request_id
  for update;

  if not found then
    raise exception 'Certificate request not found.';
  end if;

  if v_request.status = 'issued' then
    select c.* into v_certificate
    from public.certificates c
    where c.id = v_request.certificate_id;
    return query select v_request.id, v_request.status, v_certificate.id, v_certificate.certificate_number;
    return;
  end if;

  if p_decision = 'review' then
    update public.certificate_requests
    set status = 'under_review',
        reviewer_notes = nullif(trim(p_review_notes), ''),
        reviewed_by = v_admin_id,
        reviewed_at = now(),
        updated_at = now()
    where id = v_request.id
    returning * into v_request;
    return query select v_request.id, v_request.status, null::uuid, null::text;
    return;
  end if;

  if p_decision = 'reject' then
    update public.certificate_requests
    set status = 'rejected',
        reviewer_notes = coalesce(nullif(trim(p_review_notes), ''), 'Eligibility could not be verified.'),
        reviewed_by = v_admin_id,
        reviewed_at = now(),
        updated_at = now()
    where id = v_request.id
    returning * into v_request;
    return query select v_request.id, v_request.status, null::uuid, null::text;
    return;
  end if;

  if v_request.status = 'rejected' or v_request.status = 'cancelled' then
    raise exception 'This request is closed. The learner must submit a new request.';
  end if;

  if v_request.pathway = 'online' and v_request.lesson_id is not null then
    if not exists (
      select 1 from public.lesson_progress lp
      where lp.user_id = v_request.user_id and lp.lesson_id = v_request.lesson_id and lp.status = 'completed'
    ) or coalesce((v_request.eligibility_snapshot->>'score')::integer,0) < 3 then
      raise exception 'The selected lesson and assessment must be completed.';
    end if;
  elsif v_request.pathway = 'online' then
    -- Legacy whole-course applications submitted before this migration.
    select count(distinct lp.lesson_id)::integer into v_completed_lessons
    from public.lesson_progress lp
    where lp.user_id = v_request.user_id and lp.status = 'completed';

    select exists (
      select 1
      from public.quiz_attempts qa
      where qa.user_id = v_request.user_id
        and qa.status = 'completed'
        and qa.total_questions > 0
        and qa.score * 100 >= qa.total_questions * 70
    ) into v_assessment_passed;

    if v_completed_lessons < 9 or not v_assessment_passed then
      raise exception 'The learner no longer meets the online certificate requirements.';
    end if;
  else
    if not exists (
      select 1
      from public.cohort_participants cp
      where cp.id = v_request.participant_id
        and cp.attendance_status = 'present'
        and cp.assessment_status in ('passed', 'exempt')
    ) then
      raise exception 'Physical attendance and assessment eligibility must be recorded first.';
    end if;
  end if;

  v_number := 'DIRI-' || to_char(current_date, 'YYYY') || '-' ||
    upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));

  insert into public.certificates (
    user_id,
    cohort_id,
    participant_id,
    request_id,
    full_learner_name,
    certificate_title,
    certificate_number,
    source_pathway,
    delivery_method,
    issued_by,
    status
  )
  select
    v_request.user_id,
    cp.cohort_id,
    v_request.participant_id,
    v_request.id,
    v_request.full_learner_name,
    v_request.certificate_title,
    v_number,
    v_request.pathway,
    'digital',
    v_admin_id,
    'valid'
  from (select 1) seed
  left join public.cohort_participants cp on cp.id = v_request.participant_id
  returning * into v_certificate;

  update public.certificate_requests
  set status = 'issued',
      certificate_id = v_certificate.id,
      reviewer_notes = nullif(trim(p_review_notes), ''),
      reviewed_by = v_admin_id,
      reviewed_at = now(),
      updated_at = now()
  where id = v_request.id
  returning * into v_request;

  if v_request.participant_id is not null then
    update public.cohort_participants
    set certification_status = 'issued', updated_at = now()
    where id = v_request.participant_id;
  end if;

  return query select v_request.id, v_request.status, v_certificate.id, v_certificate.certificate_number;
end;
$$;
