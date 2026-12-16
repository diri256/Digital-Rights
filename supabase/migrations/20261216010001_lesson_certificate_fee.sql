insert into public.platform_settings(setting_key,setting_value,description)
values ('certificate_fee_usd','{"amount":10,"currency":"USD","applies_where_required":true}', 'Optional digital certificate after approval.') on conflict (setting_key) do nothing;
create policy "Read lesson certificate fee" on public.platform_settings for select to anon, authenticated using (setting_key='certificate_fee_usd');
