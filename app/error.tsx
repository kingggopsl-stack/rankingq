"use client";

import { useEffect } from "react";

// DB 연결 실패 등 예상하지 못한 오류가 나면 보이는 화면
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-20 text-center">
      <h1 className="text-xl font-black">잠시 문제가 생겼어요</h1>
      <p className="text-sm text-muted">랭킹을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-2 inline-flex h-12 items-center rounded-xl bg-brand px-6 font-bold text-white hover:bg-brand-dark"
      >
        다시 시도
      </button>
    </div>
  );
}
