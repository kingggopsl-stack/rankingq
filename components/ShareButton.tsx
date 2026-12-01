"use client";

import { useRef, useState } from "react";
import { Check, Share2 } from "lucide-react";
import { browserSupabase } from "@/lib/supabase/client";
import { getDeviceId } from "@/lib/device";
import type { ShareChannel } from "@/lib/types";

// 휴대폰에서는 기본 공유창(카카오톡·문자 등)을 열고, 지원하지 않으면 링크를 복사한다
export default function ShareButton({ rankingId, title }: { rankingId: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const log = (channel: ShareChannel) => {
    browserSupabase()
      .rpc("log_share", { p_ranking_id: rankingId, p_channel: channel, p_device_id: getDeviceId() })
      .then(
        () => undefined,
        () => undefined
      );
  };

  const share = async () => {
    const url = window.location.href.split("#")[0];
    const text = `${title} — 지금 순위에 한 표 보태 주세요!`;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        log("native");
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return; // 사용자가 공유창을 닫음
      }
    }

    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("이 링크를 복사해 주세요", url);
    }
    log("copy");
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={share}
      className={`inline-flex h-11 items-center gap-1.5 rounded-xl border px-4 text-sm font-bold transition ${
        copied ? "border-brand bg-brand-soft text-brand-dark" : "border-line bg-card text-ink hover:bg-bg"
      }`}
    >
      {copied ? (
        <Check className="size-4" strokeWidth={2.6} aria-hidden="true" />
      ) : (
        <Share2 className="size-4" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? "링크를 복사했어요" : "친구에게 공유하기"}</span>
    </button>
  );
}
