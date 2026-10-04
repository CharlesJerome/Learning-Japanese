-- Run in the existing Supabase project's SQL Editor. Safe to run again.
-- This adds attempt history; existing progress, profiles, and preferences remain intact.
begin;

create table if not exists public.study_attempts (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  item_key varchar(160) not null check (length(item_key) between 1 and 160),
  kind text not null check (kind in ('listening', 'grammar', 'conversation')),
  correct boolean not null,
  occurred_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists study_attempts_user_occurred_idx
  on public.study_attempts (user_id, occurred_at, id);

alter table public.study_attempts enable row level security;
revoke all on public.study_attempts from anon, authenticated;
grant select, insert on public.study_attempts to authenticated;

drop policy if exists "Read own learning attempts" on public.study_attempts;
create policy "Read own learning attempts" on public.study_attempts
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Save own learning attempts" on public.study_attempts;
create policy "Save own learning attempts" on public.study_attempts
  for insert to authenticated with check ((select auth.uid()) = user_id);

-- There are deliberately no UPDATE or DELETE grants or policies.
-- The browser retries an attempt with the same UUID using ON CONFLICT DO NOTHING.
commit;
