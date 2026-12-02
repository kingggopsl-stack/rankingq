"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowBigUp, Check, ExternalLink, Info, Plus } from "lucide-react";
import { browserSupabase } from "@/lib/supabase/client";
import { getDeviceId } from "@/lib/device";
import type { RankingItem, VoteResult } from "@/lib/types";
import RankingThumb from "./RankingThumb";
import { COUPANG_DISCLOSURE } from "@/lib/site";

const BADGES = [
  "bg-gold text-gold-ink",
  "bg-silver text-silver-ink",
  "bg-bronze text-bronze-ink",
];
const TOP3_COLORS = ["#2563eb", "#60a5fa", "#f59e0b"];

const MESSAGES: Record<string, string> = {
  already_voted: "이미 투표한 후보예요.",
  rate_limited: "투표가 너무 빨라요. 1분 뒤에 다시 해주세요.",
  not_found: "투표가 끝났거나 없는 후보예요.",
  bad_device: "투표를 처리하지 못했어요. 새로고침 후 다시 해주세요.",
  network: "인터넷 연결을 확인하고 다시 해주세요.",
};

type Props = { rankingId: string; initialItems: RankingItem[]; suggestUrl: string };

export default function RankingBoard({ rankingId, initialItems, suggestUrl }: Props) {
  const [items, setItems] = useState(initialItems);
  const [voted, setVoted] = useState<Set<string>>(new Set());
  const [pending, setPending] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<{ text: string; ok: boolean } | null>(null);
  const [live, setLive] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // 처음 화면을 열었을 때의 순위. 이후 순위가 오르내리면 ▲▼로 보여준다.
  const [baseline] = useState(() => new Map(initialItems.map((it, i) => [it.id, i + 1])));

  const showToast = useCallback((text: string, ok = false) => {
    clearTimeout(toastTimer.current);
    setToast({ text, ok });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const setVotes = useCallback((id: string, votes: number) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, votes } : it)));
  }, []);

  // 최신 투표수 + 내가 투표한 후보 불러오기, 그리고 다른 사람의 투표를 실시간으로 받기
  useEffect(() => {
    const sb = browserSupabase();
    const deviceId = getDeviceId();

    sb.from("ranking_items")
      .select("id, votes")
      .eq("ranking_id", rankingId)
      .then(({ data }) => {
        if (!data) return;
        const fresh = new Map((data as Pick<RankingItem, "id" | "votes">[]).map((d) => [d.id, d.votes]));
        setItems((prev) => prev.map((it) => ({ ...it, votes: fresh.get(it.id) ?? it.votes })));
      });

    sb.rpc("my_votes", { p_ranking_id: rankingId, p_device_id: deviceId }).then(({ data }) => {
      if (Array.isArray(data)) setVoted(new Set(data as string[]));
    });

    const channel = sb
      .channel(`ranking:${rankingId}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "ranking_items", filter: `ranking_id=eq.${rankingId}` },
        (payload) => {
          const row = payload.new as Partial<RankingItem>;
          if (row.id && typeof row.votes === "number") setVotes(row.id, row.votes);
        }
      )
      .subscribe((status: string) => setLive(status === "SUBSCRIBED"));

    return () => {
      sb.removeChannel(channel);
    };
  }, [rankingId, setVotes]);

  const vote = useCallback(
    async (item: RankingItem) => {
      if (voted.has(item.id) || pending.has(item.id)) return;

      // 먼저 화면에 반영하고(1표 추가), 서버 결과로 확정하거나 되돌린다
      setPending((p) => new Set(p).add(item.id));
      setVoted((v) => new Set(v).add(item.id));
      setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, votes: it.votes + 1 } : it)));

      const undo = () => {
        setVoted((v) => {
          const n = new Set(v);
          n.delete(item.id);
          return n;
        });
        setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, votes: Math.max(0, it.votes - 1) } : it)));
      };

      try {
        const { data, error } = await browserSupabase().rpc("cast_vote", {
          p_item_id: item.id,
          p_device_id: getDeviceId(),
        });
        if (error) throw error;
        const result = data as VoteResult;
        if (result.ok) {
          setVotes(item.id, result.votes);
          showToast(`${item.name}에 투표했어요!`, true);
        } else if (result.reason === "already_voted") {
          // 다른 탭에서 이미 투표한 경우: '투표함' 상태는 유지하고 숫자만 되돌린다
          setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, votes: Math.max(0, it.votes - 1) } : it)));
          showToast(MESSAGES.already_voted);
        } else {
          undo();
          showToast(MESSAGES[result.reason] ?? MESSAGES.network);
        }
      } catch {
        undo();
        showToast(MESSAGES.network);
      } finally {
        setPending((p) => {
          const n = new Set(p);
          n.delete(item.id);
          return n;
        });
      }
    },
    [voted, pending, setVotes, showToast]
  );

  const sorted = useMemo(
    () => [...items].sort((a, b) => b.votes - a.votes || a.created_at.localeCompare(b.created_at)),
    [items]
  );
  const total = sorted.reduce((s, it) => s + it.votes, 0);
  const max = sorted[0]?.votes || 1;
  const share = (v: number) => (total ? (v / total) * 100 : 0);
  const myCount = items.filter((it) => voted.has(it.id)).length;

  return (
    <>
      <div className="flex flex-col gap-4 px-4 pt-4">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className={`size-1.5 rounded-full ${live ? "bg-green-500" : "bg-gray-300"}`} />
            {live ? "실시간 반영 중" : "연결 중"}
          </span>
          <span>
            총 <strong className="font-num text-ink">{total.toLocaleString("ko-KR")}</strong>표
          </span>
        </p>

        {sorted.length >= 3 && total > 0 && (
          <section aria-label="실시간 득표율" className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-bold">실시간 득표율 TOP 3</h2>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-700">
                <span className="size-1.5 rounded-full bg-red-500" />
                LIVE
              </span>
            </div>
            <div className="flex h-3 overflow-hidden rounded-md bg-gray-100">
              {sorted.slice(0, 3).map((it, i) => (
                <motion.div
                  key={it.id}
                  animate={{ width: `${share(it.votes)}%` }}
                  transition={{ duration: 0.4 }}
                  style={{ background: TOP3_COLORS[i] }}
                />
              ))}
            </div>
            <ul className="flex flex-col gap-1.5 text-xs">
              {sorted.slice(0, 3).map((it, i) => (
                <li key={it.id} className="flex items-center gap-2">
                  <span className="size-2.5 shrink-0 rounded-[3px]" style={{ background: TOP3_COLORS[i] }} />
                  <span className="flex-1 truncate text-gray-700">{it.name}</span>
                  <strong className="font-num">{share(it.votes).toFixed(1)}%</strong>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-label="랭킹 순위" className="flex flex-col gap-2.5">
          <p className="flex items-center gap-1.5 text-xs text-muted">
            <Info className="size-3.5" aria-hidden="true" />
            로그인 없이 후보마다 1번씩 투표할 수 있어요
          </p>
          <ol className="flex flex-col gap-2.5">
            {sorted.map((it, i) => {
              const rank = i + 1;
              const isVoted = voted.has(it.id);
              const delta = (baseline.get(it.id) ?? rank) - rank;
              const label = it.votes.toLocaleString("ko-KR");
              return (
                <motion.li
                  key={it.id}
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  className={`flex items-start gap-2.5 rounded-2xl border bg-card p-3 ${
                    isVoted ? "border-blue-300 ring-3 ring-brand-soft" : "border-line"
                  }`}
                >
                  <div className="flex w-7 shrink-0 flex-col items-center gap-0.5 pt-0.5">
                    <span
                      className={`flex size-7 items-center justify-center rounded-lg font-num text-sm font-bold ${
                        BADGES[i] ?? "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {rank}
                    </span>
                    <span
                      className={`text-[10px] font-bold ${
                        delta > 0 ? "text-brand-dark" : delta < 0 ? "text-red-700" : "text-gray-500"
                      }`}
                    >
                      {delta > 0 ? `▲${delta}` : delta < 0 ? `▼${-delta}` : "–"}
                    </span>
                  </div>
                  <RankingThumb src={it.image_url} alt={`${it.name} 제품 사진`} className="size-16 shrink-0 rounded-xl" />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <h3 className="text-[15px] leading-snug font-bold">{it.name}</h3>
                    {(it.brand || it.price_text) && (
                      <p className="text-xs text-muted">{[it.brand, it.price_text].filter(Boolean).join(" · ")}</p>
                    )}
                    {it.description && <p className="text-xs leading-relaxed text-gray-700">{it.description}</p>}
                    <div className="flex items-center gap-1.5">
                      <div className="h-[5px] flex-1 rounded-full bg-gray-100">
                        <motion.div
                          className={`h-[5px] rounded-full ${i === 0 ? "bg-brand" : "bg-blue-300"}`}
                          animate={{ width: `${Math.round((it.votes / max) * 100)}%` }}
                          transition={{ duration: 0.4 }}
                        />
                      </div>
                      <span className="w-11 text-right text-[11px] font-bold text-muted">
                        {share(it.votes).toFixed(1)}%
                      </span>
                    </div>
                    {it.affiliate_url && (
                      <a
                        href={`/go/${it.id}`}
                        target="_blank"
                        rel="sponsored noopener"
                        className="mt-0.5 inline-flex h-9 w-fit items-center gap-1 rounded-lg border border-line px-2.5 text-xs font-bold text-ink hover:bg-bg"
                      >
                        최저가 보기
                        <ExternalLink className="size-3" strokeWidth={2.2} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => vote(it)}
                    disabled={isVoted}
                    aria-pressed={isVoted}
                    aria-label={isVoted ? `${it.name} 투표 완료, ${label}표` : `${it.name}에 투표하기, 현재 ${label}표`}
                    className={`flex h-[72px] w-[58px] shrink-0 flex-col items-center justify-center gap-px rounded-[14px] border-[1.5px] font-num text-[13px] font-bold transition active:scale-95 ${
                      isVoted
                        ? "cursor-default border-brand bg-brand text-white"
                        : "border-gray-300 bg-white text-gray-700 hover:border-brand hover:text-brand"
                    }`}
                  >
                    {isVoted ? (
                      <Check className="size-5" strokeWidth={2.6} aria-hidden="true" />
                    ) : (
                      <ArrowBigUp className="size-5" aria-hidden="true" />
                    )}
                    {label}
                    <span className="font-sans text-[10px]">{isVoted ? "완료" : "투표"}</span>
                  </button>
                </motion.li>
              );
            })}
          </ol>
          {items.some((it) => it.affiliate_url) && (
            <p className="px-1 text-xs leading-relaxed text-muted">{COUPANG_DISCLOSURE}</p>
          )}
        </section>
      </div>

      {/* 하단 고정 바: 내 투표 수 + 후보 제안 */}
      <div className="rq-bottombar fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]">
          <div className="flex flex-1 flex-col gap-0.5">
            <span className="text-xs text-muted">내가 투표한 후보</span>
            <strong className="text-base">
              <span className="font-num text-brand">{myCount}</span> / {items.length}
            </strong>
          </div>
          <a
            href={suggestUrl}
            target={suggestUrl === "#" ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-1.5 rounded-xl bg-ink px-[18px] text-sm font-bold text-white hover:bg-gray-800"
          >
            <Plus className="size-4" strokeWidth={2.4} aria-hidden="true" />
            후보 제안하기
          </a>
        </div>
      </div>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-30 flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.p
              key={toast.text}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className={`rounded-full px-4 py-2.5 text-sm font-bold text-white shadow-lg ${
                toast.ok ? "bg-ink" : "bg-red-700"
              }`}
            >
              {toast.text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
