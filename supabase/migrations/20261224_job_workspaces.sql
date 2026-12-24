begin;

alter table public.jobs
  add column job_workspace text check (job_workspace in ('work', 'personal')),
  add column machine_folder_id uuid,
  add column machine_folder_name text,
  add column machine_folder_identifier text,
  add constraint jobs_machine_folder_valid check (
    (machine_folder_id is null and machine_folder_name is null and machine_folder_identifier is null)
    or (
      machine_folder_id is not null
      and job_workspace is not null
      and machine_folder_name is not null
      and btrim(machine_folder_name) <> ''
    )
  );

commit;
