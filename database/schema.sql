-- Student Task Tracker: run this once in Supabase (SQL Editor -> New query -> Run)

create table if not exists public.tasks (
  id          integer generated always as identity primary key,  -- set automatically
  title       text not null check (char_length(trim(title)) between 1 and 100),
  description text not null check (char_length(trim(description)) between 1 and 500),
  priority    text not null check (priority in ('Low', 'Medium', 'High')),
  due_date    date not null,
  status      text not null default 'Pending' check (status in ('Pending', 'Done')),
  created_at  timestamptz not null default now()
);

-- Row Level Security with no public policy: the public key cannot read or write
alter table public.tasks enable row level security;

-- Only our backend (which uses the secret key) may work with the table
grant select, insert, update, delete on public.tasks to service_role;

-- Sample data for testing and for the documentation screenshot
insert into public.tasks (title, description, priority, due_date, status) values
  ('Web Technologies lab', 'Build and deploy the CRUD app', 'High', '2026-12-23', 'Pending'),
  ('Database revision', 'Revise SQL joins and keys', 'Medium', '2026-12-28', 'Pending'),
  ('Library books', 'Return the borrowed books', 'Low', '2026-12-30', 'Done');
