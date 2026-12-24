begin;

alter table public.jobs
  add column if not exists diagnostic_log jsonb
    check (diagnostic_log is null or jsonb_typeof(diagnostic_log) = 'array'),
  add column if not exists diagnostic_revision integer not null default 0;

commit;
