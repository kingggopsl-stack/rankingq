// 운영자 정보. 약관·개인정보처리방침·푸터에서 함께 쓴다.
export const SITE = {
  name: "랭킹큐",
  company: "(주)레몬브로즈",
  email: "kingggopsl@gmail.com",
  // 약관·방침 시행일 (내용을 바꾸면 날짜도 바꾼다)
  effectiveDate: "2026년 12월 11일",
};

// 쿠팡 파트너스 활동 고지 문구 (쿠팡 파트너스 운영 정책상 제휴 링크 근처에 보여야 함)
export const COUPANG_DISCLOSURE =
  "이 서비스는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";

// 사이트 주소. 공유 미리보기 이미지·사이트맵 주소를 만들 때 쓴다.
// 도메인을 연결하면 Vercel 환경변수 NEXT_PUBLIC_SITE_URL 에 https://도메인 을 넣는다.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
