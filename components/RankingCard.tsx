import Link from "next/link";
import { ArrowBigUp } from "lucide-react";
import { categoryOf } from "@/lib/categories";
import type { RankingSummary } from "@/lib/queries";
import RankingThumb from "./RankingThumb";

export default function RankingCard({ r }: { r: RankingSummary }) {
  const cat = categoryOf(r.category);
  return (
    <Link
      href={`/r/${r.slug}`}
      className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-3.5 text-ink transition hover:border-gray-300 hover:shadow-sm active:scale-[0.99]"
    >
      <div className="flex gap-3">
        <div className="relative shrink-0">
          <RankingThumb src={r.coverImage} alt="" className="size-[92px] rounded-xl" />
          <span className={`absolute bottom-1.5 left-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${cat.chip}`}>
            {cat.label}
          </span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-xs text-muted">
            후보 {r.itemCount}개 · <span className="font-num">{r.totalVotes.toLocaleString("ko-KR")}</span>표
          </p>
          <h3 className="text-base leading-snug font-bold">{r.title}</h3>
          {(r.subtitle || r.editor_note) && (
            <p className="line-clamp-2 text-[13px] leading-relaxed text-muted">{r.subtitle ?? r.editor_note}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        {r.totalVotes === 0 ? (
          <div className="flex h-10 min-w-0 flex-1 items-center rounded-[10px] bg-bg px-2.5 text-[13px] font-bold text-muted">
            첫 투표로 1위를 정해 주세요
          </div>
        ) : r.top ? (
          <div className="flex h-10 min-w-0 flex-1 items-center gap-1.5 rounded-[10px] bg-bg px-2.5 text-[13px]">
            <span className="shrink-0 rounded-md bg-gold px-1.5 py-0.5 text-[11px] font-bold text-gold-ink">1위</span>
            <span className="flex-1 truncate font-bold">{r.top.name}</span>
            <span className="font-num font-bold text-brand">{r.top.percent}%</span>
          </div>
        ) : (
          <div className="flex-1" />
        )}
        <span className="inline-flex h-10 shrink-0 items-center gap-1 rounded-[10px] bg-brand px-3.5 text-[13px] font-bold text-white">
          <ArrowBigUp className="size-4 fill-current" aria-hidden="true" />
          투표하기
        </span>
      </div>
    </Link>
  );
}
