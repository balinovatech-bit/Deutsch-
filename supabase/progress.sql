begin;
create table public.meister_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 revision integer not null check (revision>0),
 data jsonb not null check (jsonb_typeof(data)='object' and octet_length(data::text)<2000000)
);
alter table public.meister_progress enable row level security;
revoke all on public.meister_progress from public, anon, authenticated;
grant select,insert,update on public.meister_progress to authenticated;
create policy own_progress on public.meister_progress for all to authenticated
 using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
commit;
