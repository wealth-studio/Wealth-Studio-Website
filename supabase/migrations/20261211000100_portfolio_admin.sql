-- Wealth Studio contact inbox and single-admin access control.
-- Run this migration in the Supabase SQL Editor before configuring the app.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null check (char_length(email) between 3 and 254),
  subject text not null check (char_length(subject) between 3 and 160),
  message text not null check (char_length(message) between 10 and 5000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);
create index if not exists contact_messages_is_read_idx on public.contact_messages (is_read, created_at desc);
alter table public.contact_messages enable row level security;
revoke all on public.contact_messages from public, anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

create table if not exists private.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
revoke all on private.admin_users from public, anon, authenticated;

create or replace function private.is_portfolio_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from private.admin_users
    where user_id = (select auth.uid())
  );
$$;
revoke all on function private.is_portfolio_admin() from public, anon;
grant execute on function private.is_portfolio_admin() to authenticated;
create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select private.is_portfolio_admin();
$$;
revoke all on function public.is_portfolio_admin() from public, anon, authenticated;
grant execute on function public.is_portfolio_admin() to authenticated;

drop policy if exists "Only portfolio admin can read messages" on public.contact_messages;
create policy "Only portfolio admin can read messages"
  on public.contact_messages for select to authenticated
  using ((select private.is_portfolio_admin()));

drop policy if exists "Only portfolio admin can update messages" on public.contact_messages;
create policy "Only portfolio admin can update messages"
  on public.contact_messages for update to authenticated
  using ((select private.is_portfolio_admin()))
  with check ((select private.is_portfolio_admin()));

drop policy if exists "Only portfolio admin can delete messages" on public.contact_messages;
create policy "Only portfolio admin can delete messages"
  on public.contact_messages for delete to authenticated
  using ((select private.is_portfolio_admin()));

create table if not exists private.contact_rate_limits (
  fingerprint text primary key check (fingerprint ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz not null default now(),
  submission_count integer not null default 0 check (submission_count >= 0)
);
revoke all on private.contact_rate_limits from public, anon, authenticated;

create or replace function public.create_contact_message(
  p_name text,
  p_email text,
  p_subject text,
  p_message text,
  p_ip_hash text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  attempts integer;
  new_message_id uuid;
begin
  if p_name is null or char_length(btrim(p_name)) not between 2 and 120
    or p_email is null or char_length(btrim(p_email)) not between 3 and 254
    or p_email !~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
    or p_subject is null or char_length(btrim(p_subject)) not between 3 and 160
    or p_message is null or char_length(btrim(p_message)) not between 10 and 5000
    or p_ip_hash is null or p_ip_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'INVALID_SUBMISSION' using errcode = '22023';
  end if;

  insert into private.contact_rate_limits (fingerprint, window_started_at, submission_count)
  values (p_ip_hash, now(), 1)
  on conflict (fingerprint) do update
    set window_started_at = case
          when private.contact_rate_limits.window_started_at < now() - interval '15 minutes' then now()
          else private.contact_rate_limits.window_started_at
        end,
        submission_count = case
          when private.contact_rate_limits.window_started_at < now() - interval '15 minutes' then 1
          else private.contact_rate_limits.submission_count + 1
        end
  returning submission_count into attempts;

  if attempts > 5 then return null; end if;

  insert into public.contact_messages (full_name, email, subject, message)
  values (btrim(p_name), lower(btrim(p_email)), btrim(p_subject), btrim(p_message))
  returning id into new_message_id;

  return new_message_id;
end;
$$;
revoke all on function public.create_contact_message(text, text, text, text, text) from public;
revoke all on function public.create_contact_message(text, text, text, text, text) from anon, authenticated;
grant execute on function public.create_contact_message(text, text, text, text, text) to service_role;
