-- ============================================================================
-- ☕ 커피브루마블 (Coffee Brew Marble) — 온라인 대전 실시간 방 동기화 SQL 스키마
-- ----------------------------------------------------------------------------
-- [사용 방법]
-- 1. Supabase 대시보드 (https://supabase.com/dashboard) 접속 후 프로젝트 선택
-- 2. 왼쪽 메뉴 [SQL Editor] 클릭 -> [New query] 생성
-- 3. 아래 SQL 전체를 복사하여 붙여넣고 [Run] 실행
-- 4. Project Settings > API Keys 에서 Project URL과 Publishable(또는 anon) Key를
--    복사하여 프로젝트의 `config.js` 상단에 입력하면 온라인 대전이 즉시 활성화됩니다!
-- ============================================================================

-- 1. 온라인 방 상태 저장 테이블 생성
create table if not exists public.coffeebrew_rooms (
  room_code text primary key,
  status text not null default 'waiting',
  host_client_id text not null,
  bet_title text not null,
  max_players smallint not null default 4,
  version bigint not null default 1,
  game_state jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. 안전한 제약 조건 추가 (재실행해도 에러 없도록 멱등성 보장)
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'coffeebrew_rooms_code_format_chk'
      and conrelid = 'public.coffeebrew_rooms'::regclass
  ) then
    alter table public.coffeebrew_rooms
      add constraint coffeebrew_rooms_code_format_chk
      check (room_code ~ '^[0-9]{4}$');
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'coffeebrew_rooms_status_chk'
      and conrelid = 'public.coffeebrew_rooms'::regclass
  ) then
    alter table public.coffeebrew_rooms
      add constraint coffeebrew_rooms_status_chk
      check (status in ('waiting', 'playing', 'finished'));
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'coffeebrew_rooms_max_players_chk'
      and conrelid = 'public.coffeebrew_rooms'::regclass
  ) then
    alter table public.coffeebrew_rooms
      add constraint coffeebrew_rooms_max_players_chk
      check (max_players between 2 and 4);
  end if;
end $$;

-- 3. 조회 및 만료 방 관리용 인덱스
create index if not exists idx_coffeebrew_rooms_status_updated
  on public.coffeebrew_rooms (status, updated_at desc);

-- 4. updated_at 자동 갱신 트리거 (SECURITY INVOKER 준수)
create or replace function public.set_coffeebrew_rooms_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_coffeebrew_rooms_updated_at on public.coffeebrew_rooms;
create trigger trg_coffeebrew_rooms_updated_at
  before update on public.coffeebrew_rooms
  for each row
  execute function public.set_coffeebrew_rooms_updated_at();

-- 5. Data API 접근 권한 부여 (최소 권한 원칙: DELETE 제외)
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.coffeebrew_rooms to anon, authenticated;

-- 6. Row Level Security (RLS) 활성화 및 정책 설정
alter table public.coffeebrew_rooms enable row level security;

drop policy if exists "coffeebrew_rooms_select_policy" on public.coffeebrew_rooms;
create policy "coffeebrew_rooms_select_policy"
  on public.coffeebrew_rooms
  for select
  to anon, authenticated
  using (true);

drop policy if exists "coffeebrew_rooms_insert_policy" on public.coffeebrew_rooms;
create policy "coffeebrew_rooms_insert_policy"
  on public.coffeebrew_rooms
  for insert
  to anon, authenticated
  with check (
    room_code ~ '^[0-9]{4}$'
    and max_players between 2 and 4
    and status in ('waiting', 'playing', 'finished')
  );

drop policy if exists "coffeebrew_rooms_update_policy" on public.coffeebrew_rooms;
create policy "coffeebrew_rooms_update_policy"
  on public.coffeebrew_rooms
  for update
  to anon, authenticated
  using (true)
  with check (
    room_code ~ '^[0-9]{4}$'
    and max_players between 2 and 4
    and status in ('waiting', 'playing', 'finished')
  );

-- 7. Supabase Realtime (실시간 구독) 테이블 등록
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    if not exists (
      select 1
      from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'coffeebrew_rooms'
    ) then
      alter publication supabase_realtime add table public.coffeebrew_rooms;
    end if;
  end if;
end $$;

-- (선택) 24시간 이상 지난 오래된 방 정리용 쿼리 (필요시 수동 또는 pg_cron으로 실행)
-- delete from public.coffeebrew_rooms where updated_at < now() - interval '24 hours';
