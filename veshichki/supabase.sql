-- Выполнить один раз в Supabase: SQL Editor → New query → вставить → Run.
create table if not exists profiles(
  id text primary key,
  body jsonb not null,
  updated_at timestamptz default now()
);
alter table profiles enable row level security;
drop policy if exists "profiles read" on profiles;
drop policy if exists "profiles insert" on profiles;
drop policy if exists "profiles update" on profiles;
drop policy if exists "profiles delete" on profiles;
create policy "profiles read" on profiles for select using (true);
create policy "profiles insert" on profiles for insert with check (true);
create policy "profiles update" on profiles for update using (true);
create policy "profiles delete" on profiles for delete using (true);

insert into storage.buckets(id,name,public) values ('img','img',true) on conflict (id) do nothing;
drop policy if exists "img read" on storage.objects;
drop policy if exists "img upload" on storage.objects;
create policy "img read" on storage.objects for select using (bucket_id='img');
create policy "img upload" on storage.objects for insert with check (bucket_id='img');
