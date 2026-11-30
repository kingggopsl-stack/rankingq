@AGENTS.md

# 랭킹큐 (RankingQ) MVP

에디터가 고른 후보에 로그인 없이 투표해 순위가 바뀌는 모바일 웹.
목표: 2026-12-11 공개하는 검증용 MVP. 기능을 늘리기보다 단순하게 유지한다.
실행 계획 문서: https://claude.ai/artifact/Ah7R58rzMBmJLe5XA6WVVU

## 스택
- Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, lucide-react
- Supabase (DB, RPC), Vercel 배포
- Next.js 16은 예전 버전과 API가 다를 수 있다. 코드를 쓰기 전에 node_modules/next/dist/docs/ 의 해당 문서를 확인한다.

## MVP 범위
- 넣는 것: 홈(카테고리 필터, 랭킹 카드), 랭킹 상세 + 투표, 중복 투표 방지, /go/[itemId] 제휴 링크 클릭 기록, 공유(링크 복사, 휴대폰 공유창, OG 이미지), 이용약관·개인정보처리방침
- 빼는 것: 로그인, 관리자 화면(Supabase 대시보드로 대신), 앱, 한줄평, 급상승, 제품·브랜드 상세

## 디자인
- design/ 폴더의 .dc.html 파일이 디자인 시안이다. 화면을 만들 때 해당 파일을 열어 레이아웃·문구·색을 따른다.
  - 홈: design/MobileHome.dc.html (데스크탑: Main.dc.html)
  - 랭킹 상세: design/MobileDetail.dc.html (데스크탑: Detail.dc.html)
- 시안의 /_blob/ 이미지 주소는 이 프로젝트에서 열리지 않는다. 실제 이미지는 DB의 image_url을 쓴다.
- 색과 글꼴은 app/globals.css 의 @theme 토큰(bg, card, ink, muted, line, brand, gold/silver/bronze 등)만 쓴다.

## 규칙
- 모바일(390px) 우선. 터치 영역 44px 이상, 글자 대비 4.5:1 이상
- UI 문구는 한국어 해요체
- 투표는 반드시 Supabase의 cast_vote RPC로만 한다. 클라이언트에서 votes를 직접 쓰지 않는다
- DB 변경은 supabase/migrations 파일로만 한다
- 비밀 키는 .env.local 에만 두고 커밋하지 않는다 (.env.example 에 이름만 적는다)
- 한 기능이 끝나면 npm run build 로 확인하고, 화면이 바뀌었으면 모바일 크기에서 직접 확인한 뒤 커밋한다
