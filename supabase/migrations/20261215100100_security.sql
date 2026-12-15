-- Permission helpers, grants and Row Level Security.

create function private.current_user_role()
returns public.user_role
language sql stable security definer set search_path = ''
as $$
  select role from public.profiles where id = (select auth.uid()) and suspended_at is null;
$$;

create function private.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select coalesce(private.current_user_role() in ('admin', 'super_admin'), false);
$$;

create function private.is_active()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select private.current_user_role() is not null;
$$;

create function private.is_exchange_member(p_exchange_id uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.exchange_lessons
    where exchange_id = p_exchange_id and teacher_id = (select auth.uid())
  );
$$;

create function private.can_chat(p_exchange_id uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select private.is_active()
    and private.is_exchange_member(p_exchange_id)
    and exists (
      select 1 from public.exchanges
      where id = p_exchange_id and status in ('accepted', 'completed')
    );
$$;

create function private.can_review(p_lesson_id uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select private.is_active() and exists (
    select 1
    from public.exchange_lessons l
    join public.exchanges e on e.id = l.exchange_id
    where l.id = p_lesson_id
      and l.learner_id = (select auth.uid())
      and e.status = 'completed'
  );
$$;

revoke all on all functions in schema private from public;
grant usage on schema private to anon, authenticated;
grant execute on function
  private.current_user_role(), private.is_admin(), private.is_active(),
  private.is_exchange_member(uuid), private.can_chat(uuid), private.can_review(uuid)
  to authenticated;

-- Start from nothing, then grant only what each role needs.
revoke all on all tables in schema public from anon, authenticated;
grant all on all tables in schema public to service_role;

grant select on public.categories, public.skills to anon, authenticated;
grant insert, update, delete on public.categories, public.skills to authenticated;
grant select on
  public.profiles, public.profile_skills, public.exchanges,
  public.exchange_lessons, public.messages, public.reviews
  to authenticated;
-- role, suspended_at and avatar_url are deliberately not updatable.
grant update (full_name, department, semester, bio, email_notifications) on public.profiles to authenticated;
grant insert, update, delete on public.profile_skills to authenticated;
grant insert (exchange_id, sender_id, body) on public.messages to authenticated;
grant insert (lesson_id, rating, comment), delete on public.reviews to authenticated;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.skills enable row level security;
alter table public.profile_skills enable row level security;
alter table public.exchanges enable row level security;
alter table public.exchange_lessons enable row level security;
alter table public.messages enable row level security;
alter table public.reviews enable row level security;
alter table public.rate_limits enable row level security;

create policy "Catalogue is public" on public.categories for select to anon, authenticated using (true);
create policy "Admins add categories" on public.categories for insert to authenticated with check ((select private.is_admin()));
create policy "Admins edit categories" on public.categories for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "Admins delete categories" on public.categories for delete to authenticated using ((select private.is_admin()));

create policy "Skills are public" on public.skills for select to anon, authenticated using (true);
create policy "Admins add skills" on public.skills for insert to authenticated with check ((select private.is_admin()));
create policy "Admins edit skills" on public.skills for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "Admins delete skills" on public.skills for delete to authenticated using ((select private.is_admin()));

create policy "Signed-in students read profiles" on public.profiles for select to authenticated using (true);
create policy "Students edit their profile" on public.profiles for update to authenticated
  using (id = (select auth.uid()) and (select private.is_active()))
  with check (id = (select auth.uid()));

create policy "Signed-in students read profile skills" on public.profile_skills for select to authenticated using (true);
create policy "Students add their skills" on public.profile_skills for insert to authenticated
  with check (profile_id = (select auth.uid()) and (select private.is_active()));
create policy "Students edit their skills" on public.profile_skills for update to authenticated
  using (profile_id = (select auth.uid()) and (select private.is_active()))
  with check (profile_id = (select auth.uid()));
create policy "Students remove their skills" on public.profile_skills for delete to authenticated
  using (profile_id = (select auth.uid()) and (select private.is_active()));

create policy "Members read exchanges" on public.exchanges for select to authenticated
  using (private.is_exchange_member(id));
create policy "Members read lessons" on public.exchange_lessons for select to authenticated
  using (private.is_exchange_member(exchange_id));

create policy "Members read messages" on public.messages for select to authenticated
  using (private.is_exchange_member(exchange_id));
create policy "Members send messages" on public.messages for insert to authenticated
  with check (sender_id = (select auth.uid()) and private.can_chat(exchange_id));

create policy "Signed-in students read reviews" on public.reviews for select to authenticated using (true);
create policy "Learners review completed lessons" on public.reviews for insert to authenticated
  with check (private.can_review(lesson_id));
create policy "Admins remove reviews" on public.reviews for delete to authenticated using ((select private.is_admin()));

alter publication supabase_realtime add table public.messages;
