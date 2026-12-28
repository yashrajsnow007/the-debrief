alter table public.essays
  drop constraint if exists essays_category_check;

alter table public.essays
  add constraint essays_category_check
  check (category in ('Politics & society', 'Culture', 'Music', 'History', 'Technology'));
