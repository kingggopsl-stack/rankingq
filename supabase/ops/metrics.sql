-- 운영 지표. Supabase → SQL Editor 에서 필요한 블록만 골라 실행하세요. (읽기만 하고 아무것도 바꾸지 않아요)
-- 날짜는 한국 시간 기준입니다.

-- 1) 날짜별 요약: 투표 수, 투표한 기기 수, 쿠팡 클릭 수, 공유 수
with d as (
  select (created_at at time zone 'Asia/Seoul')::date as day, 'vote' as kind, device_id from public.votes
  union all
  select (created_at at time zone 'Asia/Seoul')::date, 'click', device_id from public.link_clicks
  union all
  select (created_at at time zone 'Asia/Seoul')::date, 'share', device_id from public.share_events
)
select day as 날짜,
       count(*) filter (where kind = 'vote')                      as 투표수,
       count(distinct device_id) filter (where kind = 'vote')     as 투표한_기기수,
       count(*) filter (where kind = 'click')                     as 쿠팡클릭수,
       count(*) filter (where kind = 'share')                     as 공유수
from d
group by day
order by day desc
limit 30;

-- 2) 랭킹별 성과: 투표·참여 기기·클릭·공유, 그리고 투표한 기기 중 쿠팡을 누른 비율
select r.sort_order as 순서, r.title as 랭킹,
       (select count(*) from public.votes v where v.ranking_id = r.id)                        as 투표수,
       (select count(distinct v.device_id) from public.votes v where v.ranking_id = r.id)     as 참여기기,
       (select count(*) from public.link_clicks c join public.ranking_items i on i.id = c.item_id
         where i.ranking_id = r.id)                                                           as 쿠팡클릭,
       (select count(*) from public.share_events s where s.ranking_id = r.id)                 as 공유,
       round(100.0 * (select count(distinct c.device_id) from public.link_clicks c
                        join public.ranking_items i on i.id = c.item_id where i.ranking_id = r.id)
             / nullif((select count(distinct v.device_id) from public.votes v where v.ranking_id = r.id), 0), 1)
                                                                                              as 클릭전환율_퍼센트
from public.rankings r
order by r.sort_order;

-- 3) 후보별 클릭 순위 (어떤 제품이 실제로 쿠팡까지 가는지)
select r.title as 랭킹, i.name as 후보, i.votes as 투표수, count(c.id) as 쿠팡클릭
from public.ranking_items i
join public.rankings r on r.id = i.ranking_id
left join public.link_clicks c on c.item_id = i.id
group by r.title, i.id
order by 쿠팡클릭 desc, i.votes desc
limit 30;

-- 4) 공유 경로 (copy = 링크 복사, native = 휴대폰 공유창)
select channel as 경로, count(*) as 공유수
from public.share_events
group by channel
order by 공유수 desc;

-- 5) 부정 투표 의심: 같은 IP(날짜별 가명값)에서 하루에 30표 넘게 들어온 경우
select (v.created_at at time zone 'Asia/Seoul')::date as 날짜, left(v.ip_hash, 10) as ip_가명값,
       count(*) as 투표수, count(distinct v.device_id) as 기기수
from public.votes v
group by 1, v.ip_hash
having count(*) > 30
order by 투표수 desc;
