begin;

create or replace function public.save_job_photo_description(p_photo_id text, p_description text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  caller_id uuid := auth.uid();
  photo_id public.photos.id%type := p_photo_id;
begin
  if caller_id is null then
    return false;
  end if;

  update public.photos as photo
  set description = coalesce(p_description, '')
  from public.jobs as job
  where photo.id = photo_id
    and job.id = photo.job_id
    and (
      job.user_id = caller_id
      or (
        job.crew_enabled is true
        and exists (
          select 1
          from public.job_crew as member
          where member.job_id = job.id
            and member.user_id = caller_id
            and (
              member.role = 'Job Lead'
              or (member.role = 'Job Worker' and photo.uploaded_by = caller_id)
            )
        )
      )
    );

  return found;
end;
$function$;

revoke all on function public.save_job_photo_description(text, text) from public, anon;
grant execute on function public.save_job_photo_description(text, text) to authenticated;

commit;
