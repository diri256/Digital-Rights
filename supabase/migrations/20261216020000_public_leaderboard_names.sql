do $migration$
declare
  original text := pg_get_functiondef('diri_private.get_quiz_leaderboard(text)'::regprocedure);
  updated text;
begin
  updated := regexp_replace(original, $old$case when [(]select auth[.]uid[(][)][)] is null then 'Learner ' [|][|] ranked[.]leaderboard_rank::text[[:space:]]+else ranked[.]display_name end$old$, 'ranked.display_name');
  if updated = original then
    raise exception 'Unexpected leaderboard definition';
  end if;
  execute updated;
end
$migration$;

comment on function public.get_quiz_leaderboard(text) is 'Public quiz rankings with learner usernames.';
