create extension if not exists pgcrypto;

create table if not exists support_threads (
  id uuid primary key default gen_random_uuid(),
  user_email text not null unique,
  user_name text not null,
  user_plan text not null,
  language text not null default 'ru',
  status text not null default 'open',
  last_message text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists support_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references support_threads(id) on delete cascade,
  sender_role text not null,
  sender_name text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists support_messages_thread_created_idx
  on support_messages(thread_id, created_at asc);

alter publication supabase_realtime add table support_threads;
alter publication supabase_realtime add table support_messages;
