"use client";

// 로그인 없이 같은 기기를 알아보기 위한 무작위 ID.
// localStorage 와 쿠키 둘 다에 두어, 한쪽이 지워져도 다른 쪽에서 복구한다.
const KEY = "rq_device";

export function getDeviceId(): string {
  const fromStorage = localStorage.getItem(KEY);
  const fromCookie = document.cookie.match(/(?:^|; )rq_device=([^;]+)/)?.[1];
  const id = fromStorage || fromCookie || crypto.randomUUID().replace(/-/g, "");
  if (id !== fromStorage) localStorage.setItem(KEY, id);
  if (id !== fromCookie) {
    document.cookie = `${KEY}=${id}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  }
  return id;
}
