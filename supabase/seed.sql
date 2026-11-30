-- 개발용 예시 데이터 (Day 7에 실제 랭킹으로 교체)
-- 제품명·브랜드는 가짜다. affiliate_url 은 쿠팡 파트너스 승인 후 채운다.
-- 여러 번 실행해도 되도록 slug 기준으로 지우고 다시 넣는다.

delete from public.rankings where slug in ('cordless-vacuum-2026', 'sunscreen-2026');

with r as (
  insert into public.rankings (slug, category, title, subtitle, editor_note, is_published, sort_order)
  values ('cordless-vacuum-2026', 'living', '자취방 무선청소기 TOP 5', '20만 원 이하, 원룸 기준',
          '흡입력보다 무게와 먼지통 비우기 편한지를 먼저 봤어요.', true, 1)
  returning id
)
insert into public.ranking_items (ranking_id, name, brand, description, price_text, votes)
select r.id, v.name, v.brand, v.description, v.price_text, v.votes
from r, (values
  ('라이트핏 V8',   '하루가전', '1.4kg로 가장 가벼워요',          '159,000원', 128),
  ('클린웨이브 S2', '모아',     '먼지통을 한 번에 비울 수 있어요', '189,000원', 97),
  ('에어스틱 미니', '누리홈',   '거치대 없이 세워둘 수 있어요',     '129,000원', 81),
  ('파워컷 X',      '브리즈',   '흡입력이 가장 세요',              '199,000원', 64),
  ('심플봇 C1',     '데일리랩', '가장 저렴해요',                   '89,000원',  40)
) as v(name, brand, description, price_text, votes);

with r as (
  insert into public.rankings (slug, category, title, subtitle, editor_note, is_published, sort_order)
  values ('sunscreen-2026', 'beauty', '매일 바르는 선크림 TOP 5', '백탁 없는 데일리용',
          '하루 종일 발라도 답답하지 않은지를 기준으로 골랐어요.', true, 2)
  returning id
)
insert into public.ranking_items (ranking_id, name, brand, description, price_text, votes)
select r.id, v.name, v.brand, v.description, v.price_text, v.votes
from r, (values
  ('워터리 선젤',   '그린데이', '로션처럼 가볍게 발려요',  '18,000원', 210),
  ('톤업 선크림',   '모닝',     '피부 톤을 살짝 밝혀줘요', '21,000원', 175),
  ('마일드 선밀크', '순하루',   '민감한 피부도 편해요',    '24,000원', 120),
  ('선스틱 프레시', '바름',     '손에 안 묻히고 덧발라요', '16,000원', 88),
  ('데일리 선로션', '온결',     '대용량이라 넉넉해요',     '15,000원', 52)
) as v(name, brand, description, price_text, votes);
