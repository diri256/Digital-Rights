create or replace function diri_private.get_quiz_leaderboard(p_period text default 'weekly')
returns table (
  leaderboard_rank bigint,
  display_name text,
  score_points bigint,
  time_seconds bigint,
  quizzes_completed bigint,
  is_current_user boolean
)
language sql
stable
security definer
set search_path = ''
as $$
  with request_context as (
    select
      case when p_period in ('weekly', 'monthly', 'all-time') then p_period else 'weekly' end as period,
      (select auth.uid()) as caller_id
  ),
  current_week as (
    select week.id
    from public.quiz_weeks week
    where week.is_published = true
      and (week.starts_at is null or week.starts_at <= now())
      and (week.ends_at is null or week.ends_at >= now())
    order by week.week_number desc
    limit 1
  ),
  eligible_attempts as (
    select
      attempt.user_id,
      round((attempt.score::numeric / attempt.total_questions::numeric) * 1000)::bigint as score_points,
      coalesce(nullif(attempt.time_spent_seconds, 0), attempt.elapsed_seconds, 0)::bigint as time_seconds
    from public.quiz_attempts attempt
    join public.quiz_weeks attempt_week on attempt_week.id = attempt.week_id
    cross join request_context context
    where attempt.status = 'completed'
      and attempt.total_questions > 0
      and attempt_week.title not ilike '%UIGF%'
      and attempt_week.title not ilike '%UYIGF%'
      and attempt_week.title not ilike '%Internet Governance Forum%'
      and (context.period <> 'weekly' or attempt.week_id = (select id from current_week))
      and (context.period <> 'monthly' or attempt.created_at >= date_trunc('month', now()))
  ),
  totals as (
    select
      attempt.user_id,
      sum(attempt.score_points)::bigint as score_points,
      sum(attempt.time_seconds)::bigint as time_seconds,
      count(*)::bigint as quizzes_completed
    from eligible_attempts attempt
    group by attempt.user_id
  ),
  ranked as (
    select
      row_number() over (order by totals.score_points desc, totals.time_seconds asc, profile.username asc, totals.user_id asc) as leaderboard_rank,
      coalesce(nullif(btrim(profile.username), ''), 'DIRI Learner') as display_name,
      totals.score_points,
      totals.time_seconds,
      totals.quizzes_completed,
      profile.id = (select caller_id from request_context) as is_current_user
    from totals
    join public.profiles profile on profile.id = totals.user_id
  )
  select
    ranked.leaderboard_rank,
    case when (select auth.uid()) is null then 'Learner ' || ranked.leaderboard_rank::text
         else ranked.display_name end,
    ranked.score_points,
    ranked.time_seconds,
    ranked.quizzes_completed,
    ranked.is_current_user
  from ranked
  where ranked.leaderboard_rank <= 100
     or ranked.is_current_user
  order by ranked.leaderboard_rank;
$$;


-- Keep the private schema closed to guests. The existing wrapper has an
-- empty search_path and calls only the fully qualified rankings function.
alter function public.get_quiz_leaderboard(text) security definer;
grant execute on function public.get_quiz_leaderboard(text) to anon;
comment on function public.get_quiz_leaderboard(text) is 'Top quiz results with anonymous labels for visitors.';

insert into public.platform_settings(setting_key,setting_value,description)
values ('certificate_fee_usd','{"amount":10,"currency":"USD","applies_where_required":true}', 'Optional digital certificate after approval.')
on conflict (setting_key) do nothing;
create policy "Read USD certificate fee" on public.platform_settings for select
using (setting_key = 'certificate_fee_usd');
