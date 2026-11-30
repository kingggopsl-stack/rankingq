"use client";

import { useMemo, useState } from "react";
import { categoryOf } from "@/lib/categories";
import type { RankingSummary } from "@/lib/queries";
import RankingCard from "./RankingCard";

const SORTS = [
  { key: "popular", label: "인기순" },
  { key: "latest", label: "최신순" },
] as const;
type SortKey = (typeof SORTS)[number]["key"];

// 랭킹 수가 적어서(수십 개) 전부 받아 브라우저에서 거르고 정렬한다
export default function RankingList({ rankings }: { rankings: RankingSummary[] }) {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState<SortKey>("popular");

  const categories = useMemo(() => [...new Set(rankings.map((r) => r.category))], [rankings]);
  const list = useMemo(
    () =>
      rankings
        .filter((r) => filter === "all" || r.category === filter)
        .sort((a, b) =>
          sort === "latest" ? b.created_at.localeCompare(a.created_at) : b.totalVotes - a.totalVotes
        ),
    [rankings, filter, sort]
  );

  const chips = [{ key: "all", label: "전체" }, ...categories.map((c) => ({ key: c, label: categoryOf(c).label }))];

  return (
    <section aria-labelledby="list-title" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <h2 id="list-title" className="text-[21px] font-black tracking-tight">
          투표할 수 있는 랭킹
        </h2>
        <span className="text-[13px] text-muted">{list.length}개</span>
      </div>

      <div role="group" aria-label="카테고리" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none]">
        {chips.map((c) => {
          const on = c.key === filter;
          return (
            <button
              key={c.key}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c.key)}
              className={`h-11 shrink-0 rounded-full border px-4 text-sm font-bold whitespace-nowrap transition ${
                on ? "border-ink bg-ink text-white" : "border-line bg-card text-gray-700 hover:border-gray-300"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div role="group" aria-label="정렬" className="flex gap-0.5 border-b border-line">
        {SORTS.map((s) => {
          const on = s.key === sort;
          return (
            <button
              key={s.key}
              type="button"
              aria-pressed={on}
              onClick={() => setSort(s.key)}
              className={`h-11 px-2.5 text-sm font-bold ${on ? "text-ink shadow-[inset_0_-2px_0_var(--color-ink)]" : "text-muted"}`}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      {list.length > 0 ? (
        <div className="grid gap-3 md:grid-cols-2">
          {list.map((r) => (
            <RankingCard key={r.id} r={r} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-gray-300 bg-card p-8 text-center text-sm text-muted">
          이 카테고리에는 아직 랭킹이 없어요.
        </p>
      )}
    </section>
  );
}
