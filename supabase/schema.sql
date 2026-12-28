create extension if not exists pgcrypto;

create table public.editor_access (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.editor_access enable row level security;

create policy "Editors can view their own access"
  on public.editor_access
  for select
  to authenticated
  using (user_id = (select auth.uid()));

grant select on public.editor_access to authenticated;

create function public.is_editor()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.editor_access
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_editor() from public;
grant execute on function public.is_editor() to authenticated;

create table public.essays (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users (id) on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(trim(title)) > 0),
  excerpt text not null check (length(trim(excerpt)) > 0),
  category text not null check (
    category in ('Politics & society', 'Culture', 'Music', 'History', 'Technology')
  ),
  author text not null check (length(trim(author)) > 0),
  image_url text not null default '',
  image_alt text not null default '',
  body text not null check (length(trim(body)) > 0),
  status text not null default 'draft' check (status in ('draft', 'published')),
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create index essays_publication_order_idx
  on public.essays (published_at desc)
  where status = 'published';

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger essays_set_updated_at
  before update on public.essays
  for each row
  execute function public.set_updated_at();

alter table public.essays enable row level security;

create policy "Anyone can read published essays"
  on public.essays
  for select
  to anon, authenticated
  using (status = 'published');

create policy "Editors can read every essay"
  on public.essays
  for select
  to authenticated
  using ((select public.is_editor()));

create policy "Editors can create essays"
  on public.essays
  for insert
  to authenticated
  with check (
    (select public.is_editor())
    and author_id = (select auth.uid())
  );

create policy "Editors can update essays"
  on public.essays
  for update
  to authenticated
  using ((select public.is_editor()))
  with check ((select public.is_editor()));

create policy "Editors can delete essays"
  on public.essays
  for delete
  to authenticated
  using ((select public.is_editor()));

grant select on public.essays to anon, authenticated;
grant insert, update, delete on public.essays to authenticated;
