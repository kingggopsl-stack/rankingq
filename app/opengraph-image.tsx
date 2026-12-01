import { ImageResponse } from "next/og";
import { koreanFont } from "@/lib/og";

export const alt = "랭킹큐 — 에디터가 고르고, 우리가 순위를 정해요";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const line1 = "에디터가 고르고,";
  const line2 = "우리가 순위를 정해요";
  const sub = "로그인 없이 한 번 누르면 순위가 바로 바뀌어요";
  const font = await koreanFont(line1 + line2 + sub, 900);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px",
          background: "linear-gradient(135deg, #0b1220 0%, #111827 55%, #1e3a8a 100%)",
          color: "#fff",
          fontFamily: "Noto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              background: "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 900,
            }}
          >
            Q
          </div>
          <div style={{ fontSize: 38, fontWeight: 900 }}>RankingQ</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 48, fontSize: 76, fontWeight: 900, lineHeight: 1.2, letterSpacing: -2 }}>
          <div style={{ display: "flex" }}>{line1}</div>
          <div style={{ display: "flex", color: "#93c5fd" }}>{line2}</div>
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: "#cbd5e1" }}>{sub}</div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Noto", data: font, weight: 900 as const }] : [] }
  );
}
