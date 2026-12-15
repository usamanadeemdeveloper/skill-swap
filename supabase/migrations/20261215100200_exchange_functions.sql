-- Multi-row changes run here so they fully succeed or change nothing.
-- Raised messages are stable codes that the repositories translate.

create function public.set_profile_skills(p_skills jsonb)
returns void
language plpgsql security invoker set search_path = ''
as $$
begin
  delete from public.profile_skills
  where profile_id = auth.uid()
    and skill_id not in (select (s ->> 'skillId')::integer from jsonb_array_elements(p_skills) s);

  insert into public.profile_skills (profile_id, skill_id, kind, level)
  select auth.uid(), (s ->> 'skillId')::integer, (s ->> 'kind')::public.skill_kind, (s ->> 'level')::public.skill_level
  from jsonb_array_elements(p_skills) s
  on conflict (profile_id, skill_id) do update set kind = excluded.kind, level = excluded.level;
end;
$$;

create function public.create_exchange(p_lessons jsonb, p_message text default null)
returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_members uuid[];
  v_learners uuid[];
  v_count integer := jsonb_array_length(p_lessons);
  v_exchange_id uuid;
begin
  if not private.is_active() then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  select array_agg(distinct teacher_id order by teacher_id), array_agg(distinct learner_id order by learner_id)
  into v_members, v_learners
  from jsonb_to_recordset(p_lessons) as l (teacher_id uuid, learner_id uuid, skill_id integer);

  -- Everyone teaches once and learns once. With two or three people that is always one loop.
  if v_count not in (2, 3)
    or cardinality(v_members) <> v_count
    or v_members is distinct from v_learners
    or not (v_user = any (v_members))
  then
    raise exception 'INVALID_EXCHANGE';
  end if;

  -- Requests between the same people wait for each other, so duplicates cannot slip through.
  perform pg_advisory_xact_lock(hashtextextended(array_to_string(v_members, ','), 0));

  if exists (select 1 from public.profiles where id = any (v_members) and suspended_at is not null) then
    raise exception 'PARTNER_UNAVAILABLE';
  end if;

  if exists (
    select 1
    from jsonb_to_recordset(p_lessons) as l (teacher_id uuid, learner_id uuid, skill_id integer)
    where not exists (
        select 1 from public.profile_skills o
        where o.profile_id = l.teacher_id and o.skill_id = l.skill_id and o.kind = 'offered'
      )
      or not exists (
        select 1 from public.profile_skills w
        where w.profile_id = l.learner_id and w.skill_id = l.skill_id and w.kind = 'wanted'
      )
  ) then
    raise exception 'SKILLS_NOT_COMPLEMENTARY';
  end if;

  if exists (
    select 1
    from public.exchanges e
    join public.exchange_lessons el on el.exchange_id = e.id
    left join jsonb_to_recordset(p_lessons) as l (teacher_id uuid, learner_id uuid, skill_id integer)
      on l.teacher_id = el.teacher_id and l.learner_id = el.learner_id and l.skill_id = el.skill_id
    where e.status in ('pending', 'accepted')
      and e.id in (select exchange_id from public.exchange_lessons where teacher_id = v_user)
    group by e.id
    having count(*) = v_count and count(l.teacher_id) = v_count
  ) then
    raise exception 'DUPLICATE_EXCHANGE';
  end if;

  insert into public.exchanges (created_by, message)
  values (v_user, nullif(btrim(p_message), ''))
  returning id into v_exchange_id;

  insert into public.exchange_lessons (exchange_id, teacher_id, learner_id, skill_id, accepted_at)
  select v_exchange_id, l.teacher_id, l.learner_id, l.skill_id, case when l.teacher_id = v_user then now() end
  from jsonb_to_recordset(p_lessons) as l (teacher_id uuid, learner_id uuid, skill_id integer);

  return v_exchange_id;
end;
$$;

-- Locks the exchange so that simultaneous responses are handled one after another.
create function private.lock_exchange(p_exchange_id uuid, p_expected public.exchange_status)
returns public.exchanges
language plpgsql security definer set search_path = ''
as $$
declare
  v_exchange public.exchanges;
begin
  if not private.is_active() then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;
  if not private.is_exchange_member(p_exchange_id) then
    raise exception 'EXCHANGE_NOT_FOUND';
  end if;
  select * into v_exchange from public.exchanges where id = p_exchange_id for update;
  if v_exchange.status <> p_expected then
    raise exception 'INVALID_STATUS';
  end if;
  return v_exchange;
end;
$$;

create function public.respond_to_exchange(p_exchange_id uuid, p_accept boolean)
returns public.exchange_status
language plpgsql security definer set search_path = ''
as $$
declare
  v_status public.exchange_status := 'pending';
begin
  perform private.lock_exchange(p_exchange_id, 'pending');

  if exists (
    select 1 from public.exchange_lessons
    where exchange_id = p_exchange_id and teacher_id = auth.uid() and accepted_at is not null
  ) then
    raise exception 'ALREADY_RESPONDED';
  end if;

  if p_accept then
    update public.exchange_lessons set accepted_at = now()
    where exchange_id = p_exchange_id and teacher_id = auth.uid();
    if not exists (
      select 1 from public.exchange_lessons where exchange_id = p_exchange_id and accepted_at is null
    ) then
      v_status := 'accepted';
    end if;
  else
    v_status := 'rejected';
  end if;

  update public.exchanges set status = v_status where id = p_exchange_id;
  return v_status;
end;
$$;

create function public.cancel_exchange(p_exchange_id uuid)
returns public.exchange_status
language plpgsql security definer set search_path = ''
as $$
declare
  v_exchange public.exchanges;
begin
  v_exchange := private.lock_exchange(p_exchange_id, 'pending');
  if v_exchange.created_by <> auth.uid() then
    raise exception 'NOT_ALLOWED';
  end if;
  update public.exchanges set status = 'cancelled' where id = p_exchange_id;
  return 'cancelled';
end;
$$;

create function public.confirm_exchange_completion(p_exchange_id uuid)
returns public.exchange_status
language plpgsql security definer set search_path = ''
as $$
declare
  v_status public.exchange_status := 'accepted';
begin
  perform private.lock_exchange(p_exchange_id, 'accepted');
  update public.exchange_lessons set completed_at = coalesce(completed_at, now())
  where exchange_id = p_exchange_id and teacher_id = auth.uid();
  if not exists (
    select 1 from public.exchange_lessons where exchange_id = p_exchange_id and completed_at is null
  ) then
    v_status := 'completed';
  end if;
  update public.exchanges set status = v_status where id = p_exchange_id;
  return v_status;
end;
$$;

create function public.mark_exchange_read(p_exchange_id uuid)
returns void
language sql security definer set search_path = ''
as $$
  update public.exchange_lessons set last_read_at = now()
  where exchange_id = p_exchange_id and teacher_id = auth.uid();
$$;

create function public.save_learning_plan(p_lesson_id uuid, p_plan jsonb)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  update public.exchange_lessons l set learning_plan = p_plan
  from public.exchanges e
  where l.id = p_lesson_id
    and e.id = l.exchange_id
    and e.status in ('accepted', 'completed')
    and auth.uid() in (l.teacher_id, l.learner_id)
    and private.is_active();
  if not found then
    raise exception 'EXCHANGE_NOT_FOUND';
  end if;
end;
$$;

create function public.set_user_role(p_user_id uuid, p_role public.user_role)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if private.current_user_role() is distinct from 'super_admin' or p_role = 'super_admin' then
    raise exception 'NOT_ALLOWED';
  end if;
  update public.profiles set role = p_role where id = p_user_id and role <> 'super_admin';
  if not found then
    raise exception 'USER_NOT_FOUND';
  end if;
end;
$$;

create function public.set_user_suspension(p_user_id uuid, p_suspended boolean)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_actor public.user_role := private.current_user_role();
begin
  if v_actor is null or v_actor = 'student' then
    raise exception 'NOT_ALLOWED';
  end if;
  -- Admins manage students. Only the super admin can also suspend admins.
  update public.profiles set suspended_at = case when p_suspended then now() end
  where id = p_user_id
    and role <> 'super_admin'
    and (role = 'student' or v_actor = 'super_admin');
  if not found then
    raise exception 'USER_NOT_FOUND';
  end if;
end;
$$;

create function public.check_rate_limit(p_key text, p_limit integer, p_window_seconds integer)
returns table (allowed boolean, retry_after_seconds integer)
language plpgsql security definer set search_path = ''
as $$
begin
  if random() < 0.01 then
    delete from public.rate_limits where window_ends_at < now();
  end if;

  return query
  insert into public.rate_limits as r (key, request_count, window_ends_at)
  values (p_key, 1, now() + make_interval(secs => p_window_seconds))
  on conflict (key) do update set
    request_count = case when r.window_ends_at <= now() then 1 else r.request_count + 1 end,
    window_ends_at = case when r.window_ends_at <= now() then excluded.window_ends_at else r.window_ends_at end
  returning r.request_count <= p_limit, greatest(1, ceil(extract(epoch from r.window_ends_at - now()))::integer);
end;
$$;

revoke all on all functions in schema private from public;
