import Link from "next/link";
import { COUPANG_DISCLOSURE, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-xs leading-relaxed text-muted">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-num text-sm font-bold text-ink">RankingQ</span>
          <nav className="flex gap-1" aria-label="정책">
            <Link href="/terms" className="inline-flex h-11 items-center px-2 hover:text-ink">
              이용약관
            </Link>
            <Link href="/privacy" className="inline-flex h-11 items-center px-2 font-bold text-ink">
              개인정보처리방침
            </Link>
          </nav>
        </div>
        <p>
          {COUPANG_DISCLOSURE} 순위는 이용자 투표로만 정해지며 수수료는 순위에 영향을 주지 않아요.
        </p>
        <p>
          {SITE.company} · 문의{" "}
          <a href={`mailto:${SITE.email}`} className="underline hover:text-ink">
            {SITE.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
