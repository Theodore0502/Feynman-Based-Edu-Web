begin;
set local lock_timeout='5s';
create schema if not exists elis_private;
revoke all on schema elis_private from public,anon,authenticated;
create table elis_private.staff (
  user_id uuid primary key references auth.users on delete cascade,
  role text not null check(role in ('admin','curator'))
);
create function public.elis_role() returns text language sql stable security definer set search_path=''
as $$ select coalesce((select role from elis_private.staff where user_id=auth.uid()),'learner') $$;
revoke all on function public.elis_role() from public,anon;
grant execute on function public.elis_role() to authenticated;

create table public.personal_lessons (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  course text not null check(length(trim(course)) between 1 and 150),
  title text not null check(length(trim(title)) between 1 and 240),
  summary text not null check(length(trim(summary)) between 1 and 20000),
  concepts text[] not null default '{}' check(cardinality(concepts)<=50 and octet_length(concepts::text)<=5000),
  source text not null default '' check(length(source)<=600),
  created_at timestamptz not null default now()
);
alter table public.personal_lessons enable row level security;
revoke all on public.personal_lessons from public,anon,authenticated;
grant select,delete,insert(course,title,summary,concepts,source),update(course,title,summary,concepts,source) on public.personal_lessons to authenticated;
create policy own_lessons on public.personal_lessons for all to authenticated
using(owner_id=(select auth.uid())) with check(owner_id=(select auth.uid()));
create index personal_lessons_owner on public.personal_lessons(owner_id);

-- A snapshot is independent of subsequent edits and deletion of the private copy.
create table public.lesson_submissions (
 id uuid primary key default gen_random_uuid(),
 lesson_id uuid not null,
 author_id uuid not null,
 version integer not null,
 subject_id text not null references public.academic_subjects(id),
 title text not null, summary text not null, concepts text[] not null, source text not null,
 ai_feedback text not null check(length(ai_feedback)<=3000),
 state text not null default 'pending' check(state in ('pending','approved','rejected','withdrawn')),
 reviewer_id uuid, reason text, created_at timestamptz not null default now(), reviewed_at timestamptz,
 unique(lesson_id,version), check(reviewer_id is null or reviewer_id<>author_id)
);
create unique index pending_version on public.lesson_submissions(lesson_id) where state='pending';
create index submissions_author on public.lesson_submissions(author_id);
alter table public.lesson_submissions enable row level security;
revoke all on public.lesson_submissions from public,anon,authenticated;
grant select on public.lesson_submissions to authenticated;
create policy read_submissions on public.lesson_submissions for select to authenticated
using(author_id=(select auth.uid()) or ((select public.elis_role()) in ('admin','curator') and state<>'withdrawn'));

create function public.submit_lesson(p_id uuid,p_subject text,p_feedback text,p_snapshot jsonb)
returns uuid language plpgsql security definer set search_path='' as $$
declare l public.personal_lessons; result uuid;
begin
 select * into strict l from public.personal_lessons where id=p_id and owner_id=auth.uid() for update;
 if to_jsonb(l) is distinct from p_snapshot then raise exception 'Bài đã thay đổi. Tải lại trước khi gửi.'; end if;
 if cardinality(l.concepts)<1 or length(trim(l.summary))<30 or length(trim(p_feedback))=0 then raise exception 'Cần khái niệm, tóm tắt và kết quả thẩm định sơ bộ.'; end if;
 insert into public.lesson_submissions(lesson_id,author_id,version,subject_id,title,summary,concepts,source,ai_feedback)
 values(l.id,l.owner_id,1+(select coalesce(max(version),0) from public.lesson_submissions where lesson_id=l.id),p_subject,l.title,l.summary,l.concepts,l.source,p_feedback)
 returning id into result;
 return result;
end $$;

create function public.decide_lesson(p_id uuid,p_action text,p_reason text default '')
returns void language plpgsql security definer set search_path='' as $$
declare s public.lesson_submissions; topic_key text;
begin
 select * into strict s from public.lesson_submissions where id=p_id and state='pending' for update;
 if p_action='withdrawn' and s.author_id=auth.uid() then
   update public.lesson_submissions set state='withdrawn',reviewed_at=now() where id=s.id;
   return;
 end if;
 if auth.uid() is null or public.elis_role() not in ('admin','curator') or s.author_id=auth.uid()
 then raise exception 'Không có quyền duyệt bài này'; end if;
 if p_action='approved' then
   topic_key:='community-'||s.lesson_id;
   insert into public.academic_topics(id,subject_id,title,slug,summary,required_concepts,order_index)
   values(topic_key,s.subject_id,s.title,topic_key,s.summary,to_jsonb(s.concepts),
    (select coalesce(max(order_index),0)+1 from public.academic_topics where subject_id=s.subject_id))
   on conflict(id) do update set subject_id=excluded.subject_id,title=excluded.title,summary=excluded.summary,required_concepts=excluded.required_concepts;
 elsif p_action is distinct from 'rejected' or length(trim(coalesce(p_reason,'')))=0 then
   raise exception 'Cần lý do khi từ chối';
 end if;
 update public.lesson_submissions set state=p_action,reason=left(trim(p_reason),2000),reviewer_id=auth.uid(),reviewed_at=now() where id=s.id;
end $$;
revoke all on function public.submit_lesson(uuid,text,text,jsonb),public.decide_lesson(uuid,text,text) from public,anon;
grant execute on function public.submit_lesson(uuid,text,text,jsonb),public.decide_lesson(uuid,text,text) to authenticated;

do $$
declare t text; p record;
begin
 foreach t in array array['academic_domains','academic_subjects','domain_subjects','academic_topics'] loop
   for p in select policyname from pg_policies where schemaname='public' and tablename=t and cmd='ALL' and qual='true' loop
     execute format('drop policy %I on public.%I',p.policyname,t);
   end loop;
   execute format('alter table public.%I enable row level security',t);
   execute format('revoke all on public.%I from public,anon,authenticated',t);
   execute format('grant select on public.%I to anon,authenticated',t);
   execute format('grant insert,update,delete on public.%I to authenticated',t);
   execute format('create policy manage_catalog on public.%I for all to authenticated using ((select public.elis_role()) in (''curator'',''admin'')) with check ((select public.elis_role()) in (''curator'',''admin''))',t);
 end loop;
end $$;
grant insert,update,delete on public.persona_drill_questions to authenticated;
create policy manage_drills on public.persona_drill_questions for all to authenticated
using ((select public.elis_role())='admin') with check ((select public.elis_role())='admin');
notify pgrst,'reload schema';
commit;