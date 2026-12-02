create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null unique check (char_length(email) <= 254),
  interest text not null check (interest in ('general', 'planting', 'cleanup', 'education')),
  created_at timestamptz not null default now()
);

alter table public.members enable row level security;
grant insert on table public.members to anon;

-- Public visitors may submit a registration, but cannot read member records.
create policy "Visitors can register as members"
  on public.members
  for insert
  to anon
  with check (
    char_length(name) between 2 and 100
    and char_length(email) <= 254
    and interest in ('general', 'planting', 'cleanup', 'education')
  );
