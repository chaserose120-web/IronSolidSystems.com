begin;

alter table public.jobs
  add column if not exists confirmation text,
  add column if not exists segments jsonb not null default '[]'::jsonb,
  add column if not exists warranty jsonb;

commit;
