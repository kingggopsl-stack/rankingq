-- 랭킹큐 MVP 초기 스키마
-- 읽기: 누구나 (공개된 랭킹만)
-- 쓰기: 아래 함수(cast_vote, log_click, log_share)로만. 테이블에 직접 쓰는 권한은 주지 않는다.

create extension if not exists pgcrypto with schema extensions;

-- ─── 테이블 ───────────────────────────────────────────

create table public.rankings (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9-]{2,60}$'),
  category      text not null,               -- 예: 'living', 'beauty'
  title         text not null,
  subtitle      text,
  editor_note   text,                        -- 에디터 한마디
  cover_image_url text,
  is_published  boolean not null default false,
  sort_order    int not null default 0,      -- 홈에서 보이는 순서 (작을수록 위)
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table public.ranking_items (
  id            uuid primary key default gen_random_uuid(),
  ranking_id    uuid not null references public.rankings(id) on delete cascade,
  name          text not null,
  brand         text,
  description   text,                        -- 한 줄 설명
  image_url     text,
  price_text    text,                        -- 표시용 가격 (예: '39,900원')
  affiliate_url text,                        -- /go/[itemId] 가 이 주소로 보낸다
  votes         int not null default 0 check (votes >= 0),
  created_at    timestamptz not null default now()
);
create index ranking_items_ranking_votes_idx on public.ranking_items (ranking_id, votes desc);

create table public.votes (
  id          bigint generated always as identity primary key,
  item_id     uuid not null references public.ranking_items(id) on delete cascade,
  ranking_id  uuid not null references public.rankings(id) on delete cascade,
  device_id   text not null,
  ip_hash     text not null,
  created_at  timestamptz not null default now(),
  unique (item_id, device_id)
);
create index votes_ip_time_idx on public.votes (ip_hash, created_at desc);

create table public.link_clicks (
  id          bigint generated always as identity primary key,
  item_id     uuid not null references public.ranking_items(id) on delete cascade,
  device_id   text,
  created_at  timestamptz not null default now()
);
create index link_clicks_item_idx on public.link_clicks (item_id, created_at desc);

create table public.share_events (
  id          bigint generated always as identity primary key,
  ranking_id  uuid not null references public.rankings(id) on delete cascade,
  channel     text not null check (channel in ('copy', 'native', 'kakao', 'other')),
  device_id   text,
  created_at  timestamptz not null default now()
);

-- updated_at 자동 갱신
create function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger rankings_touch before update on public.rankings
  for each row execute function public.touch_updated_at();

-- ─── 권한 (RLS) ───────────────────────────────────────

alter table public.rankings      enable row level security;
alter table public.ranking_items enable row level security;
alter table public.votes         enable row level security;
alter table public.link_clicks   enable row level security;
alter table public.share_events  enable row level security;

create policy "공개 랭킹 읽기" on public.rankings
  for select to anon, authenticated
  using (is_published);

create policy "공개 랭킹의 후보 읽기" on public.ranking_items
  for select to anon, authenticated
  using (exists (
    select 1 from public.rankings r
    where r.id = ranking_id and r.is_published
  ));

-- votes, link_clicks, share_events 에는 정책이 없다 = 외부에서 읽기·쓰기 불가.
-- 관리는 Supabase 대시보드(service role)에서 한다.

-- ─── 내부 함수: 요청 IP 해시 ─────────────────────────
-- 브라우저가 Supabase를 직접 호출하므로 요청 헤더에서 IP를 읽는다.
-- 원래 IP는 저장하지 않고, 날짜를 섞은 해시만 저장한다 (하루가 지나면 같은 사람인지 알 수 없음).

create function public.request_ip_hash() returns text
language plpgsql stable
set search_path = public, extensions
as $$
declare
  h  json := nullif(current_setting('request.headers', true), '')::json;
  ip text;
begin
  ip := coalesce(
    h ->> 'cf-connecting-ip',
    split_part(h ->> 'x-forwarded-for', ',', 1),
    h ->> 'x-real-ip',
    'unknown'
  );
  return encode(digest(trim(ip) || ':' || current_date::text, 'sha256'), 'hex');
end $$;

revoke all on function public.request_ip_hash() from public, anon, authenticated;

-- ─── 투표 ─────────────────────────────────────────────
-- 결과: { ok: true, votes: n } 또는 { ok: false, reason: 'already_voted' | 'rate_limited' | 'not_found' | 'bad_device' }

create function public.cast_vote(p_item_id uuid, p_device_id text) returns json
language plpgsql volatile security definer
set search_path = public, extensions
as $$
declare
  v_ranking_id uuid;
  v_ip_hash    text := public.request_ip_hash();
  v_votes      int;
begin
  if p_device_id is null or length(p_device_id) not between 16 and 64 then
    return json_build_object('ok', false, 'reason', 'bad_device');
  end if;

  select i.ranking_id into v_ranking_id
  from public.ranking_items i
  join public.rankings r on r.id = i.ranking_id
  where i.id = p_item_id and r.is_published;

  if v_ranking_id is null then
    return json_build_object('ok', false, 'reason', 'not_found');
  end if;

  -- 같은 IP에서 1분에 20표 넘게 들어오면 거절
  if (select count(*) from public.votes
      where ip_hash = v_ip_hash and created_at > now() - interval '1 minute') >= 20 then
    return json_build_object('ok', false, 'reason', 'rate_limited');
  end if;

  insert into public.votes (item_id, ranking_id, device_id, ip_hash)
  values (p_item_id, v_ranking_id, p_device_id, v_ip_hash)
  on conflict (item_id, device_id) do nothing;

  if not found then
    return json_build_object('ok', false, 'reason', 'already_voted');
  end if;

  update public.ranking_items set votes = votes + 1
  where id = p_item_id
  returning votes into v_votes;

  return json_build_object('ok', true, 'votes', v_votes);
end $$;

-- 이 기기가 이 랭킹에서 이미 투표한 후보 id 목록 (새로고침해도 '투표함' 표시 유지)
create function public.my_votes(p_ranking_id uuid, p_device_id text) returns setof uuid
language sql stable security definer
set search_path = public
as $$
  select item_id from public.votes
  where ranking_id = p_ranking_id and device_id = p_device_id;
$$;

-- ─── 클릭·공유 기록 ───────────────────────────────────

create function public.log_click(p_item_id uuid, p_device_id text default null) returns void
language sql volatile security definer
set search_path = public
as $$
  insert into public.link_clicks (item_id, device_id)
  select p_item_id, left(p_device_id, 64)
  where exists (select 1 from public.ranking_items where id = p_item_id);
$$;

create function public.log_share(p_ranking_id uuid, p_channel text, p_device_id text default null) returns void
language sql volatile security definer
set search_path = public
as $$
  insert into public.share_events (ranking_id, channel, device_id)
  select p_ranking_id,
         case when p_channel in ('copy', 'native', 'kakao') then p_channel else 'other' end,
         left(p_device_id, 64)
  where exists (select 1 from public.rankings where id = p_ranking_id);
$$;

revoke all on function public.cast_vote(uuid, text)        from public;
revoke all on function public.my_votes(uuid, text)         from public;
revoke all on function public.log_click(uuid, text)        from public;
revoke all on function public.log_share(uuid, text, text)  from public;
grant execute on function public.cast_vote(uuid, text)       to anon, authenticated;
grant execute on function public.my_votes(uuid, text)        to anon, authenticated;
grant execute on function public.log_click(uuid, text)       to anon, authenticated;
grant execute on function public.log_share(uuid, text, text) to anon, authenticated;

-- ─── 실시간 순위 변경 ────────────────────────────────
-- 다른 사람이 투표하면 상세 화면의 순위가 바로 바뀌도록 votes 컬럼 변경을 내보낸다.
alter publication supabase_realtime add table public.ranking_items;
