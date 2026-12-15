-- Read queries that are faster or safer in one database call.

create function private.skills_json(p_profile_id uuid, p_kind public.skill_kind)
returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select coalesce(
    jsonb_agg(jsonb_build_object('id', s.id, 'name', s.name, 'level', ps.level) order by s.name),
    '[]'::jsonb
  )
  from public.profile_skills ps
  join public.skills s on s.id = ps.skill_id
  where ps.profile_id = p_profile_id and ps.kind = p_kind;
$$;

create function public.search_students(
  p_search text default null,
  p_category text default null,
  p_skill text default null,
  p_limit integer default 12,
  p_offset integer default 0
)
returns table (
  id uuid, full_name text, department text, semester smallint, bio text, avatar_url text,
  offered jsonb, wanted jsonb, total_count bigint
)
language sql stable security invoker set search_path = ''
as $$
  with input as (
    select '%' || replace(replace(replace(btrim(p_search), '\', '\\'), '%', '\%'), '_', '\_') || '%' as pattern
  ),
  found as (
    select p.id, p.created_at, count(*) over () as total_count
    from public.profiles p, input
    where p.suspended_at is null
      and p.id <> auth.uid()
      and exists (
        select 1
        from public.profile_skills ps
        join public.skills s on s.id = ps.skill_id
        join public.categories c on c.id = s.category_id
        where ps.profile_id = p.id
          and ps.kind = 'offered'
          and (p_skill is null or s.slug = p_skill)
          and (p_category is null or c.slug = p_category)
          and (input.pattern is null or s.name ilike input.pattern or p.full_name ilike input.pattern)
      )
    order by p.created_at desc, p.id
    limit least(p_limit, 50) offset p_offset
  )
  select p.id, p.full_name, p.department, p.semester, p.bio, p.avatar_url,
    private.skills_json(p.id, 'offered'), private.skills_json(p.id, 'wanted'), f.total_count
  from found f
  join public.profiles p on p.id = f.id
  order by f.created_at desc, f.id;
$$;

create function public.list_skill_overview()
returns table (id integer, name text, slug text, category_name text, category_slug text, student_count bigint)
language sql stable security invoker set search_path = ''
as $$
  select s.id, s.name, s.slug, c.name, c.slug, count(p.id)
  from public.skills s
  join public.categories c on c.id = s.category_id
  left join public.profile_skills ps on ps.skill_id = s.id and ps.kind = 'offered'
  left join public.profiles p on p.id = ps.profile_id and p.suspended_at is null
  group by s.id, c.id
  order by count(p.id) desc, s.name;
$$;

-- Students who teach something I want and want something I teach.
create function public.find_matches(p_limit integer default 12)
returns table (
  id uuid, full_name text, department text, semester smallint, bio text, avatar_url text,
  they_teach jsonb, you_teach jsonb
)
language sql stable security invoker set search_path = ''
as $$
  with mine as (
    select skill_id, kind, level from public.profile_skills where profile_id = auth.uid()
  ),
  they_teach as (
    select o.profile_id, count(*) as total,
      sum(case o.level when 'advanced' then 3 when 'intermediate' then 2 else 1 end) as strength,
      jsonb_agg(jsonb_build_object('id', s.id, 'name', s.name, 'level', o.level) order by o.level desc, s.name) as skills
    from mine m
    join public.profile_skills o on o.skill_id = m.skill_id and o.kind = 'offered'
    join public.skills s on s.id = o.skill_id
    where m.kind = 'wanted'
    group by o.profile_id
  ),
  you_teach as (
    select w.profile_id, count(*) as total,
      jsonb_agg(jsonb_build_object('id', s.id, 'name', s.name, 'level', m.level) order by m.level desc, s.name) as skills
    from mine m
    join public.profile_skills w on w.skill_id = m.skill_id and w.kind = 'wanted'
    join public.skills s on s.id = w.skill_id
    where m.kind = 'offered'
    group by w.profile_id
  )
  select p.id, p.full_name, p.department, p.semester, p.bio, p.avatar_url, t.skills, y.skills
  from they_teach t
  join you_teach y on y.profile_id = t.profile_id
  join public.profiles p on p.id = t.profile_id
  where p.suspended_at is null and p.id <> auth.uid()
  order by t.total + y.total desc, t.strength desc, p.created_at
  limit least(p_limit, 50);
$$;

-- I teach B, B teaches C, C teaches me.
create function public.find_three_way_matches(p_limit integer default 6)
returns table (
  second_id uuid, second_name text, second_avatar text,
  third_id uuid, third_name text, third_avatar text,
  you_teach jsonb, second_teaches jsonb, third_teaches jsonb
)
language sql stable security invoker set search_path = ''
as $$
  select distinct on (b.id, c.id)
    b.id, b.full_name, b.avatar_url, c.id, c.full_name, c.avatar_url,
    jsonb_build_object('id', s1.id, 'name', s1.name),
    jsonb_build_object('id', s2.id, 'name', s2.name),
    jsonb_build_object('id', s3.id, 'name', s3.name)
  from public.profile_skills my_offer
  join public.profile_skills b_want on b_want.skill_id = my_offer.skill_id and b_want.kind = 'wanted'
  join public.profiles b on b.id = b_want.profile_id and b.suspended_at is null
  join public.profile_skills b_offer on b_offer.profile_id = b.id and b_offer.kind = 'offered'
  join public.profile_skills c_want on c_want.skill_id = b_offer.skill_id and c_want.kind = 'wanted'
  join public.profiles c on c.id = c_want.profile_id and c.suspended_at is null
  join public.profile_skills c_offer on c_offer.profile_id = c.id and c_offer.kind = 'offered'
  join public.profile_skills my_want on my_want.skill_id = c_offer.skill_id
    and my_want.kind = 'wanted' and my_want.profile_id = my_offer.profile_id
  join public.skills s1 on s1.id = my_offer.skill_id
  join public.skills s2 on s2.id = b_offer.skill_id
  join public.skills s3 on s3.id = c_offer.skill_id
  where my_offer.profile_id = auth.uid()
    and my_offer.kind = 'offered'
    and b.id <> my_offer.profile_id
    and c.id <> my_offer.profile_id
    and b.id <> c.id
  order by b.id, c.id, s1.name, s2.name, s3.name
  limit least(p_limit, 20);
$$;

create function public.count_unread_messages()
returns table (exchange_id uuid, unread bigint)
language sql stable security invoker set search_path = ''
as $$
  select l.exchange_id, count(m.id)
  from public.exchange_lessons l
  join public.messages m on m.exchange_id = l.exchange_id
    and m.sender_id <> auth.uid()
    and m.created_at > coalesce(l.last_read_at, '-infinity')
  where l.teacher_id = auth.uid()
  group by l.exchange_id;
$$;

-- Returns only public review details, never the private lesson.
create function public.get_profile_reviews(p_profile_id uuid)
returns table (lesson_id uuid, rating smallint, comment text, created_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select r.lesson_id, r.rating, r.comment, r.created_at
  from public.reviews r
  join public.exchange_lessons l on l.id = r.lesson_id
  where l.teacher_id = p_profile_id
  order by r.created_at desc
  limit 20;
$$;

create function public.get_admin_stats()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not private.is_admin() then
    raise exception 'NOT_ALLOWED';
  end if;
  return jsonb_build_object(
    'students', (select count(*) from public.profiles),
    'suspended', (select count(*) from public.profiles where suspended_at is not null),
    'skills', (select count(*) from public.skills),
    'reviews', (select count(*) from public.reviews),
    'exchanges', (
      select jsonb_object_agg(s.status, (select count(*) from public.exchanges e where e.status = s.status))
      from unnest(enum_range(null::public.exchange_status)) as s (status)
    )
  );
end;
$$;

revoke all on all functions in schema private from public;
grant execute on function private.skills_json(uuid, public.skill_kind) to authenticated;

-- PostgreSQL lets everyone run new functions by default, so close that first.
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function
  public.set_profile_skills(jsonb),
  public.create_exchange(jsonb, text),
  public.respond_to_exchange(uuid, boolean),
  public.cancel_exchange(uuid),
  public.confirm_exchange_completion(uuid),
  public.mark_exchange_read(uuid),
  public.save_learning_plan(uuid, jsonb),
  public.set_user_role(uuid, public.user_role),
  public.set_user_suspension(uuid, boolean),
  public.search_students(text, text, text, integer, integer),
  public.list_skill_overview(),
  public.find_matches(integer),
  public.find_three_way_matches(integer),
  public.count_unread_messages(),
  public.get_profile_reviews(uuid),
  public.get_admin_stats()
  to authenticated;
grant execute on function public.check_rate_limit(text, integer, integer) to service_role;
