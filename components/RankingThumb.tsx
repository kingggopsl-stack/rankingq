import { Trophy } from "lucide-react";

// 이미지가 없으면 회색 상자에 트로피 아이콘을 보여준다
export default function RankingThumb({ src, alt, className }: { src: string | null; alt: string; className: string }) {
  if (!src) {
    return (
      <div className={`flex items-center justify-center bg-gray-100 text-gray-400 ${className}`} aria-hidden="true">
        <Trophy className="size-8" strokeWidth={1.6} />
      </div>
    );
  }
  // 이미지 주소가 여러 쇼핑몰이라 next/image 허용 목록을 두지 않는다
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
}
