import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-xs leading-relaxed text-muted md:flex-row md:items-center md:justify-between">
        <span className="font-num text-sm font-bold text-ink">RankingQ</span>
        <p>
          일부 링크는 제휴 링크이며 구매 시 수수료를 받을 수 있지만, 순위에는 영향을 주지 않습니다.
        </p>
        <nav className="flex gap-4" aria-label="정책">
          <Link href="/terms" className="hover:text-ink">이용약관</Link>
          <Link href="/privacy" className="hover:text-ink">개인정보처리방침</Link>
        </nav>
      </div>
    </footer>
  );
}
