-- Rebrand: partner approval/rejection notifications said "MGC"; now "B2Greens".
-- Same function as 20260830150000_notifications_table.sql, only the copy changes
-- (create or replace keeps the existing trigger attached).

create or replace function public.notify_partner_status_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_token text;
  v_title text;
  v_body text;
begin
  if new.status is not distinct from old.status then
    return new;
  end if;

  if new.status = 'approved' then
    v_title := 'Partner application approved';
    v_body := 'Welcome aboard! Your B2Greens partner account for ' || new.business_name || ' is now active.';
  elsif new.status = 'rejected' then
    v_title := 'Partner application update';
    v_body := 'We couldn''t approve your B2Greens partner application for ' || new.business_name || ' this time.';
  else
    return new;
  end if;

  insert into public.notifications (profile_id, type, title, body, data)
  values (
    new.profile_id, 'partner', v_title, v_body,
    jsonb_build_object('partner_id', new.id, 'status', new.status)
  );

  select push_token into v_token from public.profiles where id = new.profile_id;
  if v_token is not null then
    perform public.send_expo_push_notification(
      v_token, v_title, v_body,
      jsonb_build_object('type', 'partner', 'status', new.status)
    );
  end if;

  return new;
end;
$$;

-- Fix notifications already stored with the old name.
update public.notifications
   set body = replace(body, 'MGC', 'B2Greens')
 where type = 'partner' and body like '%MGC%';
