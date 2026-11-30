import Link from "next/link";
import { Plus } from "lucide-react";

// 랭킹 제안 폼 주소는 .env.local 의 NEXT_PUBLIC_SUGGEST_URL 로 설정
const suggestUrl = process.env.NEXT_PUBLIC_SUGGEST_URL || "#";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 md:h-16">
        <Link href="/" className="flex items-center gap-2 text-ink" aria-label="랭킹큐 홈">
          <span className="flex size-8 items-center justify-center rounded-lg bg-brand font-num text-lg font-bold text-white">
            Q
          </span>
          <span className="font-num text-xl font-bold tracking-tight">RankingQ</span>
        </Link>
        <a
          href={suggestUrl}
          target={suggestUrl === "#" ? undefined : "_blank"}
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-1 rounded-xl bg-brand px-4 text-sm font-bold text-white hover:bg-brand-dark"
        >
          <Plus className="size-4" aria-hidden="true" strokeWidth={2.4} />
          랭킹 제안
        </a>
      </div>
    </header>
  );
}
