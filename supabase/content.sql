-- npm run content 로 만든 파일입니다. 직접 고치지 말고 content/*.csv 를 고친 뒤 다시 만드세요.
-- 만든 시각: 2026-12-08T06:03:02.127Z
-- Supabase → SQL Editor 에 전체를 붙여넣고 Run 하세요. 여러 번 실행해도 됩니다. 투표 수는 그대로 남습니다.

begin;

-- 겨울 털실내화 TOP 5
insert into public.rankings (slug, category, title, subtitle, editor_note, cover_image_url, is_published, sort_order)
values ('winter-slippers', 'living', '겨울 털실내화 TOP 5', '집에서도, 동네 마실에도', '발이 시린 겨울밤에 가장 손이 가는 실내화를 골랐어요. 따뜻함과 함께 미끄럽지 않은지도 봤어요.', null, true, 1)
on conflict (slug) do update set category = excluded.category, title = excluded.title, subtitle = excluded.subtitle,
  editor_note = excluded.editor_note, cover_image_url = excluded.cover_image_url,
  is_published = excluded.is_published, sort_order = excluded.sort_order;

update public.ranking_items i set brand = '어그(UGG)', description = '양털 안감이 발 전체를 감싸 가장 따뜻해요', image_url = 'https://image15.coupangcdn.com/image/affiliate/banner/f2725a1ba17be4aa8340f3a7296bbe5c@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji66Ogy8d2'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'winter-slippers' and i.name = '스커페트 II';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '스커페트 II', '어그(UGG)', '양털 안감이 발 전체를 감싸 가장 따뜻해요', 'https://image15.coupangcdn.com/image/affiliate/banner/f2725a1ba17be4aa8340f3a7296bbe5c@2x.jpg', null, 'https://link.coupang.com/a/ji66Ogy8d2'
  from public.rankings r where r.slug = 'winter-slippers'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '스커페트 II');
update public.ranking_items i set brand = '크록스', description = '가볍고 물에 강해 베란다까지 신기 편해요', image_url = 'https://image1.coupangcdn.com/image/affiliate/banner/42f77a1272e07faff843d8c2801b4225@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji65shWpSS'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'winter-slippers' and i.name = '클래식 라인드 클로그';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '클래식 라인드 클로그', '크록스', '가볍고 물에 강해 베란다까지 신기 편해요', 'https://image1.coupangcdn.com/image/affiliate/banner/42f77a1272e07faff843d8c2801b4225@2x.jpg', null, 'https://link.coupang.com/a/ji65shWpSS'
  from public.rankings r where r.slug = 'winter-slippers'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '클래식 라인드 클로그');
update public.ranking_items i set brand = '버켄스탁', description = '발바닥 모양 깔창이라 오래 서 있어도 편해요', image_url = 'https://img4a.coupangcdn.com/image/affiliate/banner/fcbcb4fdc7848548b0752a4e06d70959@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji7buiBDxt'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'winter-slippers' and i.name = '보스턴 시어링';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '보스턴 시어링', '버켄스탁', '발바닥 모양 깔창이라 오래 서 있어도 편해요', 'https://img4a.coupangcdn.com/image/affiliate/banner/fcbcb4fdc7848548b0752a4e06d70959@2x.jpg', null, 'https://link.coupang.com/a/ji7buiBDxt'
  from public.rankings r where r.slug = 'winter-slippers'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '보스턴 시어링');
update public.ranking_items i set brand = '스케쳐스', description = '발목까지 덮는 패딩 부츠라 동네 마실에 좋아요', image_url = 'https://img2a.coupangcdn.com/image/affiliate/banner/9c286d7e1706bdb2b936cfa84e393d15@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji7fvRfZ36'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'winter-slippers' and i.name = '아치 핏 디스커버 부츠';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '아치 핏 디스커버 부츠', '스케쳐스', '발목까지 덮는 패딩 부츠라 동네 마실에 좋아요', 'https://img2a.coupangcdn.com/image/affiliate/banner/9c286d7e1706bdb2b936cfa84e393d15@2x.jpg', null, 'https://link.coupang.com/a/ji7fvRfZ36'
  from public.rankings r where r.slug = 'winter-slippers'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '아치 핏 디스커버 부츠');
update public.ranking_items i set brand = '베어파우', description = '부담 없는 가격의 양털 슬리퍼예요', image_url = 'https://image9.coupangcdn.com/image/affiliate/banner/62bb560a0579d801f95001960f946b2a@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji7gZ0g6sm'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'winter-slippers' and i.name = '캐니언 양털 슬리퍼';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '캐니언 양털 슬리퍼', '베어파우', '부담 없는 가격의 양털 슬리퍼예요', 'https://image9.coupangcdn.com/image/affiliate/banner/62bb560a0579d801f95001960f946b2a@2x.jpg', null, 'https://link.coupang.com/a/ji7gZ0g6sm'
  from public.rankings r where r.slug = 'winter-slippers'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '캐니언 양털 슬리퍼');
delete from public.ranking_items i using public.rankings r
  where r.id = i.ranking_id and r.slug = 'winter-slippers' and i.votes = 0 and i.name not in ('스커페트 II', '클래식 라인드 클로그', '보스턴 시어링', '아치 핏 디스커버 부츠', '캐니언 양털 슬리퍼');

-- 입문 러닝화 TOP 5
insert into public.rankings (slug, category, title, subtitle, editor_note, cover_image_url, is_published, sort_order)
values ('running-shoes', 'sports', '입문 러닝화 TOP 5', '쿠션 좋은 데일리 러닝용', '처음 달리기를 시작하는 분이 오래 신을 수 있는 쿠션과 착화감을 기준으로 골랐어요.', null, true, 2)
on conflict (slug) do update set category = excluded.category, title = excluded.title, subtitle = excluded.subtitle,
  editor_note = excluded.editor_note, cover_image_url = excluded.cover_image_url,
  is_published = excluded.is_published, sort_order = excluded.sort_order;

update public.ranking_items i set brand = '나이키', description = '페가수스의 쿠션을 한층 강화한 상위 모델이에요', image_url = 'https://image2.coupangcdn.com/image/affiliate/banner/435aba58738b3375bc8fc0738cd492cc@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji7NHYwcVg'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'running-shoes' and i.name = '페가수스 프리미엄';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '페가수스 프리미엄', '나이키', '페가수스의 쿠션을 한층 강화한 상위 모델이에요', 'https://image2.coupangcdn.com/image/affiliate/banner/435aba58738b3375bc8fc0738cd492cc@2x.jpg', null, 'https://link.coupang.com/a/ji7NHYwcVg'
  from public.rankings r where r.slug = 'running-shoes'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '페가수스 프리미엄');
update public.ranking_items i set brand = '아식스', description = '통통 튀는 쿠션감이 경쾌해요', image_url = 'https://img1a.coupangcdn.com/image/affiliate/banner/fc2a06361a20232a5d9c57e2c92399a1@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji7Mxlb6jI'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'running-shoes' and i.name = '노바블라스트 6';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '노바블라스트 6', '아식스', '통통 튀는 쿠션감이 경쾌해요', 'https://img1a.coupangcdn.com/image/affiliate/banner/fc2a06361a20232a5d9c57e2c92399a1@2x.jpg', null, 'https://link.coupang.com/a/ji7Mxlb6jI'
  from public.rankings r where r.slug = 'running-shoes'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '노바블라스트 6');
update public.ranking_items i set brand = '호카', description = '두툼하고 푹신한 쿠션이 특징이에요', image_url = 'https://img1c.coupangcdn.com/image/affiliate/banner/ebd1c3ec9caed992e805006c97f574fc@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji7RrkKtiK'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'running-shoes' and i.name = '클리프톤 10';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '클리프톤 10', '호카', '두툼하고 푹신한 쿠션이 특징이에요', 'https://img1c.coupangcdn.com/image/affiliate/banner/ebd1c3ec9caed992e805006c97f574fc@2x.jpg', null, 'https://link.coupang.com/a/ji7RrkKtiK'
  from public.rankings r where r.slug = 'running-shoes'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '클리프톤 10');
update public.ranking_items i set brand = '뉴발란스', description = '푹신하면서도 흔들림 없는 데일리 러닝화예요', image_url = 'https://image10.coupangcdn.com/image/affiliate/banner/d88f9e787e9f4b9b560fa78d4b4ab183@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji7SKwjgSO'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'running-shoes' and i.name = '프레시폼 X 880v15';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '프레시폼 X 880v15', '뉴발란스', '푹신하면서도 흔들림 없는 데일리 러닝화예요', 'https://image10.coupangcdn.com/image/affiliate/banner/d88f9e787e9f4b9b560fa78d4b4ab183@2x.jpg', null, 'https://link.coupang.com/a/ji7SKwjgSO'
  from public.rankings r where r.slug = 'running-shoes'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '프레시폼 X 880v15');
update public.ranking_items i set brand = '브룩스', description = '발볼 넓은 2E 사이즈에 착지감이 부드러워요', image_url = 'https://img4a.coupangcdn.com/image/affiliate/banner/80866b43d70bce6ce66dec4bf2cb2e53@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji7TQoaZSS'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'running-shoes' and i.name = '고스트 (2E 와이드)';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '고스트 (2E 와이드)', '브룩스', '발볼 넓은 2E 사이즈에 착지감이 부드러워요', 'https://img4a.coupangcdn.com/image/affiliate/banner/80866b43d70bce6ce66dec4bf2cb2e53@2x.jpg', null, 'https://link.coupang.com/a/ji7TQoaZSS'
  from public.rankings r where r.slug = 'running-shoes'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '고스트 (2E 와이드)');
delete from public.ranking_items i using public.rankings r
  where r.id = i.ranking_id and r.slug = 'running-shoes' and i.votes = 0 and i.name not in ('페가수스 프리미엄', '노바블라스트 6', '클리프톤 10', '프레시폼 X 880v15', '고스트 (2E 와이드)');

-- 출근길 텀블러 TOP 5
insert into public.rankings (slug, category, title, subtitle, editor_note, cover_image_url, is_published, sort_order)
values ('tumbler', 'living', '출근길 텀블러 TOP 5', '보온·보냉, 매일 들고 다니는 데일리용', '하루 종일 들고 다녀도 무겁지 않은지와 새지 않는지를 먼저 봤어요.', null, true, 3)
on conflict (slug) do update set category = excluded.category, title = excluded.title, subtitle = excluded.subtitle,
  editor_note = excluded.editor_note, cover_image_url = excluded.cover_image_url,
  is_published = excluded.is_published, sort_order = excluded.sort_order;

update public.ranking_items i set brand = '스탠리', description = '887mL 대용량에 손잡이·빨대가 있어 하루 종일 마시기 좋아요', image_url = 'https://img4c.coupangcdn.com/image/affiliate/banner/95ec7b3e32e60aac4253094e5f404c5f@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji88JnarMy'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'tumbler' and i.name = '퀜처 H2.0 플로우스테이트';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '퀜처 H2.0 플로우스테이트', '스탠리', '887mL 대용량에 손잡이·빨대가 있어 하루 종일 마시기 좋아요', 'https://img4c.coupangcdn.com/image/affiliate/banner/95ec7b3e32e60aac4253094e5f404c5f@2x.jpg', null, 'https://link.coupang.com/a/ji88JnarMy'
  from public.rankings r where r.slug = 'tumbler'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '퀜처 H2.0 플로우스테이트');
update public.ranking_items i set brand = '써모스', description = '버튼 한 번에 열리는 500mL 원터치 텀블러예요', image_url = 'https://image9.coupangcdn.com/image/affiliate/banner/e42621d59fb2ef9f3b5ac18804ecbdf7@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji9aXBxb4u'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'tumbler' and i.name = '뉴 데일리 원터치 텀블러 JNL-505K';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '뉴 데일리 원터치 텀블러 JNL-505K', '써모스', '버튼 한 번에 열리는 500mL 원터치 텀블러예요', 'https://image9.coupangcdn.com/image/affiliate/banner/e42621d59fb2ef9f3b5ac18804ecbdf7@2x.jpg', null, 'https://link.coupang.com/a/ji9aXBxb4u'
  from public.rankings r where r.slug = 'tumbler'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '뉴 데일리 원터치 텀블러 JNL-505K');
update public.ranking_items i set brand = '조지루시', description = '뚜껑에 고무 패킹이 없어 세척이 간편해요 (360mL)', image_url = 'https://img1a.coupangcdn.com/image/affiliate/banner/7972cd02734c4781aeac8d4dfd5992a0@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji9c7nCQdo'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'tumbler' and i.name = '심리스리드 스크류 텀블러 SU-AA';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '심리스리드 스크류 텀블러 SU-AA', '조지루시', '뚜껑에 고무 패킹이 없어 세척이 간편해요 (360mL)', 'https://img1a.coupangcdn.com/image/affiliate/banner/7972cd02734c4781aeac8d4dfd5992a0@2x.jpg', null, 'https://link.coupang.com/a/ji9c7nCQdo'
  from public.rankings r where r.slug = 'tumbler'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '심리스리드 스크류 텀블러 SU-AA');
update public.ranking_items i set brand = '락앤락', description = '컵홀더에 쏙 들어가는 600mL 가성비 텀블러예요', image_url = 'https://img3a.coupangcdn.com/image/affiliate/banner/c732ac129623ebb351e43bfda8e042b9@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji9eNIjuDY'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'tumbler' and i.name = '메트로 머그';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '메트로 머그', '락앤락', '컵홀더에 쏙 들어가는 600mL 가성비 텀블러예요', 'https://img3a.coupangcdn.com/image/affiliate/banner/c732ac129623ebb351e43bfda8e042b9@2x.jpg', null, 'https://link.coupang.com/a/ji9eNIjuDY'
  from public.rankings r where r.slug = 'tumbler'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '메트로 머그');
update public.ranking_items i set brand = '타이거', description = '300mL 작은 크기라 작은 가방에도 쏙 들어가요', image_url = 'https://img2a.coupangcdn.com/image/affiliate/banner/a8face885716eb05695b060c4b3518eb@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji9fWeuU9I'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'tumbler' and i.name = '수퍼클린 플러스 컴팩트';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '수퍼클린 플러스 컴팩트', '타이거', '300mL 작은 크기라 작은 가방에도 쏙 들어가요', 'https://img2a.coupangcdn.com/image/affiliate/banner/a8face885716eb05695b060c4b3518eb@2x.jpg', null, 'https://link.coupang.com/a/ji9fWeuU9I'
  from public.rankings r where r.slug = 'tumbler'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '수퍼클린 플러스 컴팩트');
delete from public.ranking_items i using public.rankings r
  where r.id = i.ranking_id and r.slug = 'tumbler' and i.votes = 0 and i.name not in ('퀜처 H2.0 플로우스테이트', '뉴 데일리 원터치 텀블러 JNL-505K', '심리스리드 스크류 텀블러 SU-AA', '메트로 머그', '수퍼클린 플러스 컴팩트');

-- 데일리 샴푸 TOP 5
insert into public.rankings (slug, category, title, subtitle, editor_note, cover_image_url, is_published, sort_order)
values ('daily-shampoo', 'beauty', '데일리 샴푸 TOP 5', '매일 쓰는 대용량, 드럭스토어 인기템', '향과 거품감처럼 매일 감을 때 느껴지는 사용감을 기준으로 골랐어요.', null, true, 4)
on conflict (slug) do update set category = excluded.category, title = excluded.title, subtitle = excluded.subtitle,
  editor_note = excluded.editor_note, cover_image_url = excluded.cover_image_url,
  is_published = excluded.is_published, sort_order = excluded.sort_order;

update public.ranking_items i set brand = '미쟝센', description = '세럼 샴푸 라인의 대표 제품이에요 (530mL)', image_url = 'https://image12.coupangcdn.com/image/affiliate/banner/cf9d486bb78d9dd8101cf3a6b9274de5@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji9hS3cZ2a'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'daily-shampoo' and i.name = '퍼펙트 매직 스트레이트 세럼 샴푸';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '퍼펙트 매직 스트레이트 세럼 샴푸', '미쟝센', '세럼 샴푸 라인의 대표 제품이에요 (530mL)', 'https://image12.coupangcdn.com/image/affiliate/banner/cf9d486bb78d9dd8101cf3a6b9274de5@2x.jpg', null, 'https://link.coupang.com/a/ji9hS3cZ2a'
  from public.rankings r where r.slug = 'daily-shampoo'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '퍼펙트 매직 스트레이트 세럼 샴푸');
update public.ranking_items i set brand = '려', description = '플로럴 파우더리 향의 한방 샴푸예요 (480mL)', image_url = 'https://image13.coupangcdn.com/image/affiliate/banner/f4e3ebebafd9db6d1239228927f7b0ce@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji9i2lOoo0'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'daily-shampoo' and i.name = '함빛 극손상 앤 영양 샴푸';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '함빛 극손상 앤 영양 샴푸', '려', '플로럴 파우더리 향의 한방 샴푸예요 (480mL)', 'https://image13.coupangcdn.com/image/affiliate/banner/f4e3ebebafd9db6d1239228927f7b0ce@2x.jpg', null, 'https://link.coupang.com/a/ji9i2lOoo0'
  from public.rankings r where r.slug = 'daily-shampoo'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '함빛 극손상 앤 영양 샴푸');
update public.ranking_items i set brand = '라보에이치', description = '약산성 샴푸에 리필팩이라 경제적이에요 (400mL)', image_url = 'https://image10.coupangcdn.com/image/affiliate/banner/01bcaa1447fdeb449a48bcdfc7676c0b@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji9koUzyQC'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'daily-shampoo' and i.name = '댄드러프클리닉 약산성 샴푸 리필';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '댄드러프클리닉 약산성 샴푸 리필', '라보에이치', '약산성 샴푸에 리필팩이라 경제적이에요 (400mL)', 'https://image10.coupangcdn.com/image/affiliate/banner/01bcaa1447fdeb449a48bcdfc7676c0b@2x.jpg', null, 'https://link.coupang.com/a/ji9koUzyQC'
  from public.rankings r where r.slug = 'daily-shampoo'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '댄드러프클리닉 약산성 샴푸 리필');
update public.ranking_items i set brand = '닥터포헤어', description = '500mL 2개에 미니 샴푸까지 오는 구성이에요', image_url = 'https://img3c.coupangcdn.com/image/affiliate/banner/add92c7c2718fb6c10e178dad2879c83@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji9mMeEObs'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'daily-shampoo' and i.name = '폴리젠 샴푸';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '폴리젠 샴푸', '닥터포헤어', '500mL 2개에 미니 샴푸까지 오는 구성이에요', 'https://img3c.coupangcdn.com/image/affiliate/banner/add92c7c2718fb6c10e178dad2879c83@2x.jpg', null, 'https://link.coupang.com/a/ji9mMeEObs'
  from public.rankings r where r.slug = 'daily-shampoo'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '폴리젠 샴푸');
update public.ranking_items i set brand = '엘라스틴', description = '피치 블로썸 향의 1L 대용량 2개 구성이에요', image_url = 'https://img5a.coupangcdn.com/image/affiliate/banner/91d0fdf930184ad736cbe5a8edbb876b@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/ji9nWe8L24'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'daily-shampoo' and i.name = '프로틴 클리닉 10000 샴푸';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '프로틴 클리닉 10000 샴푸', '엘라스틴', '피치 블로썸 향의 1L 대용량 2개 구성이에요', 'https://img5a.coupangcdn.com/image/affiliate/banner/91d0fdf930184ad736cbe5a8edbb876b@2x.jpg', null, 'https://link.coupang.com/a/ji9nWe8L24'
  from public.rankings r where r.slug = 'daily-shampoo'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '프로틴 클리닉 10000 샴푸');
delete from public.ranking_items i using public.rankings r
  where r.id = i.ranking_id and r.slug = 'daily-shampoo' and i.votes = 0 and i.name not in ('퍼펙트 매직 스트레이트 세럼 샴푸', '함빛 극손상 앤 영양 샴푸', '댄드러프클리닉 약산성 샴푸 리필', '폴리젠 샴푸', '프로틴 클리닉 10000 샴푸');

-- 골전도 이어폰 TOP 5
insert into public.rankings (slug, category, title, subtitle, editor_note, cover_image_url, is_published, sort_order)
values ('bone-conduction', 'tech', '골전도 이어폰 TOP 5', '러닝·자전거용, 귀를 막지 않는', '운동하면서도 주변 소리를 들을 수 있는지와 오래 껴도 편한지를 기준으로 골랐어요.', null, true, 5)
on conflict (slug) do update set category = excluded.category, title = excluded.title, subtitle = excluded.subtitle,
  editor_note = excluded.editor_note, cover_image_url = excluded.cover_image_url,
  is_published = excluded.is_published, sort_order = excluded.sort_order;

update public.ranking_items i set brand = '샥즈', description = '샥즈 최상위 모델로 저음을 보강했어요', image_url = 'https://image7.coupangcdn.com/image/affiliate/banner/c676b8065d95d37ec4d1853f558b01ab@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/jjaEggHh9g'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'bone-conduction' and i.name = '오픈런 프로 2';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '오픈런 프로 2', '샥즈', '샥즈 최상위 모델로 저음을 보강했어요', 'https://image7.coupangcdn.com/image/affiliate/banner/c676b8065d95d37ec4d1853f558b01ab@2x.jpg', null, 'https://link.coupang.com/a/jjaEggHh9g'
  from public.rankings r where r.slug = 'bone-conduction'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '오픈런 프로 2');
update public.ranking_items i set brand = '샥즈', description = '골전도 입문용으로 많이 찾는 가성비 모델이에요', image_url = 'https://image3.coupangcdn.com/image/affiliate/banner/23bb0d11421e07a8681c74756f49b5ea@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/jjaGlKZAAe'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'bone-conduction' and i.name = '오픈무브';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '오픈무브', '샥즈', '골전도 입문용으로 많이 찾는 가성비 모델이에요', 'https://image3.coupangcdn.com/image/affiliate/banner/23bb0d11421e07a8681c74756f49b5ea@2x.jpg', null, 'https://link.coupang.com/a/jjaGlKZAAe'
  from public.rankings r where r.slug = 'bone-conduction'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '오픈무브');
update public.ranking_items i set brand = '순토', description = '뒷면 LED가 있어 밤 러닝에 좋아요', image_url = 'https://img4a.coupangcdn.com/image/affiliate/banner/801ed785b00b6b82700743310543211f@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/jjaHqiXlV6'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'bone-conduction' and i.name = '윙';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '윙', '순토', '뒷면 LED가 있어 밤 러닝에 좋아요', 'https://img4a.coupangcdn.com/image/affiliate/banner/801ed785b00b6b82700743310543211f@2x.jpg', null, 'https://link.coupang.com/a/jjaHqiXlV6'
  from public.rankings r where r.slug = 'bone-conduction'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '윙');
update public.ranking_items i set brand = '필립스', description = '가전 브랜드 필립스의 골전도 무선 헤드셋이에요', image_url = 'https://img1a.coupangcdn.com/image/affiliate/banner/0bdaef6f4aa3b4e1b5c19eb3312ba292@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/jjaIPzM6bC'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'bone-conduction' and i.name = 'TAA6609';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, 'TAA6609', '필립스', '가전 브랜드 필립스의 골전도 무선 헤드셋이에요', 'https://img1a.coupangcdn.com/image/affiliate/banner/0bdaef6f4aa3b4e1b5c19eb3312ba292@2x.jpg', null, 'https://link.coupang.com/a/jjaIPzM6bC'
  from public.rankings r where r.slug = 'bone-conduction'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = 'TAA6609');
update public.ranking_items i set brand = '에이투', description = '소리를 키워 주는 음성 증폭 기능이 있어요', image_url = 'https://image8.coupangcdn.com/image/affiliate/banner/6de43449f1534a61be8af67101d224f1@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/jjaLz2Jsv6'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'bone-conduction' and i.name = '히어로 본';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '히어로 본', '에이투', '소리를 키워 주는 음성 증폭 기능이 있어요', 'https://image8.coupangcdn.com/image/affiliate/banner/6de43449f1534a61be8af67101d224f1@2x.jpg', null, 'https://link.coupang.com/a/jjaLz2Jsv6'
  from public.rankings r where r.slug = 'bone-conduction'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '히어로 본');
delete from public.ranking_items i using public.rankings r
  where r.id = i.ranking_id and r.slug = 'bone-conduction' and i.votes = 0 and i.name not in ('오픈런 프로 2', '오픈무브', '윙', 'TAA6609', '히어로 본');

-- 3단 자동우산 TOP 5
insert into public.rankings (slug, category, title, subtitle, editor_note, cover_image_url, is_published, sort_order)
values ('folding-umbrella', 'living', '3단 자동우산 TOP 5', '가방에 쏙, 버튼 한 번에 펴지는', '가방에 늘 넣어 다닐 수 있는 무게와 바람 부는 날에도 버티는지를 기준으로 골랐어요.', null, true, 6)
on conflict (slug) do update set category = excluded.category, title = excluded.title, subtitle = excluded.subtitle,
  editor_note = excluded.editor_note, cover_image_url = excluded.cover_image_url,
  is_published = excluded.is_published, sort_order = excluded.sort_order;

update public.ranking_items i set brand = '송월우산', description = '펼치면 넉넉한 대형 사이즈에 암막 코팅이에요', image_url = 'https://image9.coupangcdn.com/image/affiliate/banner/4142689c8ff756e2cf25c14c091e52a4@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/jjaNdzQ5wO'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'folding-umbrella' and i.name = '3단 대형 완전자동 우산';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '3단 대형 완전자동 우산', '송월우산', '펼치면 넉넉한 대형 사이즈에 암막 코팅이에요', 'https://image9.coupangcdn.com/image/affiliate/banner/4142689c8ff756e2cf25c14c091e52a4@2x.jpg', null, 'https://link.coupang.com/a/jjaNdzQ5wO'
  from public.rankings r where r.slug = 'folding-umbrella'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '3단 대형 완전자동 우산');
update public.ranking_items i set brand = '협립', description = '오래된 국내 우산 브랜드의 튼튼한 완전자동 우산이에요', image_url = 'https://image1.coupangcdn.com/image/affiliate/banner/80de5199ef33bc6185299d22d438b609@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/jjaOxElLGe'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'folding-umbrella' and i.name = '3단 70 VIP 완전자동 우산';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '3단 70 VIP 완전자동 우산', '협립', '오래된 국내 우산 브랜드의 튼튼한 완전자동 우산이에요', 'https://image1.coupangcdn.com/image/affiliate/banner/80de5199ef33bc6185299d22d438b609@2x.jpg', null, 'https://link.coupang.com/a/jjaOxElLGe'
  from public.rankings r where r.slug = 'folding-umbrella'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '3단 70 VIP 완전자동 우산');
update public.ranking_items i set brand = '토스(totes)', description = '가볍고 펴고 접기가 모두 자동이에요', image_url = 'https://img1c.coupangcdn.com/image/affiliate/banner/d287022e2de46430e1e52953c6f378a6@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/jjaPEl72Gq'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'folding-umbrella' and i.name = '솔리드 3단 전자동 우산';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '솔리드 3단 전자동 우산', '토스(totes)', '가볍고 펴고 접기가 모두 자동이에요', 'https://img1c.coupangcdn.com/image/affiliate/banner/d287022e2de46430e1e52953c6f378a6@2x.jpg', null, 'https://link.coupang.com/a/jjaPEl72Gq'
  from public.rankings r where r.slug = 'folding-umbrella'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '솔리드 3단 전자동 우산');
update public.ranking_items i set brand = '블런트', description = '바람에 잘 뒤집히지 않는 설계로 유명해요', image_url = 'https://img5c.coupangcdn.com/image/affiliate/banner/5af90eb059f593cbe3e1d8ab6be8abbd@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/jjaRb92TRI'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'folding-umbrella' and i.name = '메트로';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '메트로', '블런트', '바람에 잘 뒤집히지 않는 설계로 유명해요', 'https://img5c.coupangcdn.com/image/affiliate/banner/5af90eb059f593cbe3e1d8ab6be8abbd@2x.jpg', null, 'https://link.coupang.com/a/jjaRb92TRI'
  from public.rankings r where r.slug = 'folding-umbrella'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '메트로');
update public.ranking_items i set brand = '에스텐즈', description = '209g 초경량에 햇빛 가리개로도 쓰는 우양산이에요', image_url = 'https://image7.coupangcdn.com/image/affiliate/banner/f86a7dc03c41d2a1e1008f1d568b8e4d@2x.jpg', price_text = null, affiliate_url = 'https://link.coupang.com/a/jjaTFqiKbs'
  from public.rankings r where r.id = i.ranking_id and r.slug = 'folding-umbrella' and i.name = '이지클로즈 3단 자동 우양산';
insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)
  select r.id, '이지클로즈 3단 자동 우양산', '에스텐즈', '209g 초경량에 햇빛 가리개로도 쓰는 우양산이에요', 'https://image7.coupangcdn.com/image/affiliate/banner/f86a7dc03c41d2a1e1008f1d568b8e4d@2x.jpg', null, 'https://link.coupang.com/a/jjaTFqiKbs'
  from public.rankings r where r.slug = 'folding-umbrella'
    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = '이지클로즈 3단 자동 우양산');
delete from public.ranking_items i using public.rankings r
  where r.id = i.ranking_id and r.slug = 'folding-umbrella' and i.votes = 0 and i.name not in ('3단 대형 완전자동 우산', '3단 70 VIP 완전자동 우산', '솔리드 3단 전자동 우산', '메트로', '이지클로즈 3단 자동 우양산');

-- 자취방 무선청소기 TOP 5
insert into public.rankings (slug, category, title, subtitle, editor_note, cover_image_url, is_published, sort_order)
values ('cordless-vacuum-2026', 'living', '자취방 무선청소기 TOP 5', '20만 원 이하, 원룸 기준', '(예시 랭킹 - 숨김)', null, false, 90)
on conflict (slug) do update set category = excluded.category, title = excluded.title, subtitle = excluded.subtitle,
  editor_note = excluded.editor_note, cover_image_url = excluded.cover_image_url,
  is_published = excluded.is_published, sort_order = excluded.sort_order;

delete from public.ranking_items i using public.rankings r
  where r.id = i.ranking_id and r.slug = 'cordless-vacuum-2026' and i.votes = 0;

-- 매일 바르는 선크림 TOP 5
insert into public.rankings (slug, category, title, subtitle, editor_note, cover_image_url, is_published, sort_order)
values ('sunscreen-2026', 'beauty', '매일 바르는 선크림 TOP 5', '백탁 없는 데일리용', '(예시 랭킹 - 숨김)', null, false, 91)
on conflict (slug) do update set category = excluded.category, title = excluded.title, subtitle = excluded.subtitle,
  editor_note = excluded.editor_note, cover_image_url = excluded.cover_image_url,
  is_published = excluded.is_published, sort_order = excluded.sort_order;

delete from public.ranking_items i using public.rankings r
  where r.id = i.ranking_id and r.slug = 'sunscreen-2026' and i.votes = 0;

commit;

-- 확인: 랭킹별 후보 수와 투표 수
select r.sort_order, r.slug, r.title, r.is_published, count(i.id) as 후보수, coalesce(sum(i.votes), 0) as 투표수
from public.rankings r left join public.ranking_items i on i.ranking_id = r.id
group by r.id order by r.sort_order;
