// 쿠팡 파트너스 '이미지+텍스트' 배너(240×480: 쿠팡 로고 · 상품 사진 · 상품명 · 쇼핑하기 버튼)인지 확인
export function isCoupangBanner(src: string | null | undefined): boolean {
  return !!src && src.includes("coupangcdn.com/image/affiliate/banner/");
}
