-- 정식 공개 직전에 한 번 실행하세요. (되돌릴 수 없어요)
-- 1) 개발용 예시 랭킹 2개를 지웁니다. 딸린 후보·투표·클릭·공유 기록도 함께 지워져요.
-- 2) 실제 랭킹에 테스트하며 넣은 투표·클릭·공유 기록을 지우고 투표 수를 0으로 되돌립니다.
--    → 베타 테스트 투표를 남기고 싶으면 2) 부분은 빼고 실행하세요.

begin;

-- 1)
delete from public.rankings where slug in ('cordless-vacuum-2026', 'sunscreen-2026');

-- 2)
delete from public.votes;
delete from public.link_clicks;
delete from public.share_events;
update public.ranking_items set votes = 0;

commit;

-- 확인: 모두 0이어야 합니다
select (select count(*) from public.votes) as 투표기록,
       (select coalesce(sum(votes), 0) from public.ranking_items) as 투표수합계,
       (select count(*) from public.rankings) as 남은랭킹수;
