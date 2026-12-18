-- Run this once in Supabase: SQL Editor > New query > paste > Run.
create table if not exists public.comments (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 40),
  message text not null check (char_length(message) between 1 and 300),
  created_at timestamptz not null default now()
);

alter table public.comments enable row level security;

-- Visitors can read and add comments. They cannot edit or delete.
create policy "anyone can read comments" on public.comments
  for select to anon using (true);

create policy "anyone can add comments" on public.comments
  for insert to anon
  with check (char_length(name) between 1 and 40 and char_length(message) between 1 and 300);

-- To remove a bad comment: Table Editor > comments > delete the row.
