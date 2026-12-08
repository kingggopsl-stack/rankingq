import { Trophy } from "lucide-react";
import { isCoupangBanner } from "@/lib/images";

// 이미지가 없으면 회색 상자에 트로피 아이콘을 보여준다
export default function RankingThumb({ src, alt, className }: { src: string | null; alt: string; className: string }) {
  if (!src) {
    return (
      <div className={`flex items-center justify-center bg-gray-100 text-gray-400 ${className}`} aria-hidden="true">
        <Trophy className="size-8" strokeWidth={1.6} />
      </div>
    );
  }
  // 쿠팡 배너는 가운데 상품 사진 부분(가로 10~230, 세로 75~295)만 정사각형으로 잘라 보여준다
  if (isCoupangBanner(src)) {
    return (
      <div className={`relative overflow-hidden bg-white ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="absolute max-w-none"
          style={{ width: "109.09%", left: "-4.55%", top: "-34.09%" }}
        />
      </div>
    );
  }
  // 이미지 주소가 여러 쇼핑몰이라 next/image 허용 목록을 두지 않는다
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
}
