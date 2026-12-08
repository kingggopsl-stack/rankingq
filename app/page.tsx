import Link from "next/link";
import { isCoupangBanner } from "@/lib/images";
import RankingThumb from "@/components/RankingThumb";
import { ArrowRight, Plus } from "lucide-react";
import { getHomeRankings, type RankingSummary } from "@/lib/queries";
import RankingList from "@/components/RankingList";

const suggestUrl = process.env.NEXT_PUBLIC_SUGGEST_URL || "#";

const STEPS = ["랭킹 고르기", "로그인 없이 투표", "순위 바로 확인"];

export default async function Home() {
  const rankings = await getHomeRankings();
  // 맨 위 큰 카드: sort_order 가 가장 작은 랭킹 (대시보드에서 숫자로 바꿀 수 있음)
  const featured = rankings[0];

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-[22px] px-4 pt-4 pb-12 md:pt-8">
      {featured ? <Hero r={featured} /> : <EmptyHero />}

      <section aria-label="이용 방법" className="grid grid-cols-3 gap-2">
        {STEPS.map((label, i) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1.5 rounded-[14px] border border-line bg-card px-1.5 py-3 text-center"
          >
            <span className="flex size-[26px] items-center justify-center rounded-full bg-brand-soft font-num text-[13px] font-bold text-brand-dark">
              {i + 1}
            </span>
            <span className="text-xs leading-snug font-bold">{label}</span>
          </div>
        ))}
      </section>

      {rankings.length > 0 && <RankingList rankings={rankings} />}

      <section className="flex flex-col items-center gap-2.5 rounded-[18px] border border-brand-soft bg-blue-50 px-5 py-6 text-center">
        <h2 className="text-lg font-black">찾는 랭킹이 없나요?</h2>
        <p className="text-[13px] leading-relaxed text-gray-700">
          주제를 제안하면 에디터가 검토해서 새 랭킹을 열어 드려요.
        </p>
        <a
          href={suggestUrl}
          target={suggestUrl === "#" ? undefined : "_blank"}
          rel="noopener noreferrer"
          className="inline-flex h-12 w-full max-w-sm items-center justify-center gap-1.5 rounded-xl bg-ink text-[15px] font-bold text-white hover:bg-gray-800"
        >
          <Plus className="size-4" strokeWidth={2.4} aria-hidden="true" />
          새 랭킹 제안하기
        </a>
      </section>
    </div>
  );
}

function Hero({ r }: { r: RankingSummary }) {
  return (
    <Link
      href={`/r/${r.slug}`}
      className="relative block h-[340px] overflow-hidden rounded-[20px] bg-ink text-white md:h-[380px]"
    >
      {r.coverImage && !isCoupangBanner(r.coverImage) ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={r.coverImage} alt="" className="absolute inset-0 size-full object-cover opacity-50" />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,#1d4ed8_0,transparent_55%),radial-gradient(circle_at_0%_100%,#7c2d12_0,transparent_50%)] opacity-70" />
      )}
      {isCoupangBanner(r.coverImage) && (
        <div className="absolute top-5 right-5 md:top-8 md:right-8">
          <RankingThumb src={r.coverImage} alt="" className="size-24 rounded-2xl shadow-lg ring-4 ring-white/10 md:size-32" />
        </div>
      )}
      <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-8">
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-full bg-hot px-2.5 py-1 text-xs font-bold text-ink">이번 주 HOT</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold">
            <span className="size-1.5 rounded-full bg-green-400" />
            누적 <span className="font-num">{r.totalVotes.toLocaleString("ko-KR")}</span>표
          </span>
        </div>
        <div className="flex flex-col gap-2.5 md:max-w-xl">
          <h1 className="text-[30px] leading-tight font-black tracking-tight md:text-4xl">{r.title}</h1>
          {(r.editor_note || r.subtitle) && (
            <p className="text-sm leading-relaxed text-gray-200">{r.editor_note ?? r.subtitle}</p>
          )}
          <span className="mt-1.5 flex h-[50px] items-center justify-center gap-1.5 rounded-[14px] bg-brand text-base font-bold md:w-64">
            지금 투표하러 가기
            <ArrowRight className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function EmptyHero() {
  return (
    <section className="rounded-[20px] bg-ink px-6 py-10 text-white">
      <p className="text-sm font-bold text-orange-300">곧 공개</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight">
        에디터가 고르고,
        <br />
        우리가 순위를 정해요.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-gray-300">첫 랭킹을 준비하고 있어요. 조금만 기다려 주세요.</p>
    </section>
  );
}
