import "server-only";

import { cacheLife } from "next/cache";

// 공유 미리보기 이미지(OG)용 한글 글꼴.
// 이미지 생성기는 woff2 를 못 읽고, 한글 글꼴 전체는 너무 커서
// 구글 폰트에서 이미지에 쓰인 글자만 담은 TTF 를 받아 온다.
export async function koreanFont(text: string, weight: 700 | 900): Promise<ArrayBuffer | null> {
  "use cache";
  cacheLife("days");
  try {
    const chars = [...new Set(text + "0123456789RankingQ%표위·")].join("");
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@${weight}&text=${encodeURIComponent(chars)}`
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}
