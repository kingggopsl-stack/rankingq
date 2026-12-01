import { ImageResponse } from "next/og";
import { getRanking } from "@/lib/queries";
import { koreanFont } from "@/lib/og";

export const alt = "랭킹큐 실시간 랭킹";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MEDALS = [
  { bg: "#fbbf24", fg: "#78350f" },
  { bg: "#e5e7eb", fg: "#374151" },
  { bg: "#fed7aa", fg: "#9a3412" },
];

// 카카오톡·문자로 링크를 보내면 보이는 미리보기 이미지: 제목 + 현재 TOP 3
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = await getRanking(slug);

  const title = r?.title ?? "랭킹큐";
  const items = r?.items.slice(0, 3) ?? [];
  const total = r?.items.reduce((s, it) => s + it.votes, 0) ?? 0;
  const pct = (v: number) => (total ? Math.round((v / total) * 100) : 0);
  const cta = "지금 투표하고 순위를 바꿔 보세요";

  const allText = [title, cta, "실시간 투표 중", "누적", ...items.map((i) => i.name)].join("");
  const [bold, black] = await Promise.all([koreanFont(allText, 700), koreanFont(allText, 900)]);
  const fonts = [
    ...(bold ? [{ name: "Noto", data: bold, weight: 700 as const }] : []),
    ...(black ? [{ name: "Noto", data: black, weight: 900 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #0b1220 0%, #111827 55%, #1e3a8a 100%)",
          color: "#fff",
          fontFamily: "Noto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 30,
                fontWeight: 900,
              }}
            >
              Q
            </div>
            <div style={{ fontSize: 32, fontWeight: 900 }}>RankingQ</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.14)",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#4ade80" }} />
            실시간 투표 중 · 누적 {total.toLocaleString("ko-KR")}표
          </div>
        </div>

        <div style={{ display: "flex", marginTop: 40, fontSize: 64, fontWeight: 900, lineHeight: 1.2, letterSpacing: -2 }}>
          {title}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: "auto" }}>
          {items.map((it, i) => (
            <div
              key={it.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "14px 22px",
                borderRadius: 18,
                background: "rgba(255,255,255,0.08)",
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  background: MEDALS[i].bg,
                  color: MEDALS[i].fg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                }}
              >
                {i + 1}
              </div>
              <div style={{ display: "flex", flex: 1 }}>{it.name}</div>
              <div style={{ display: "flex", color: "#93c5fd", fontWeight: 900 }}>{pct(it.votes)}%</div>
            </div>
          ))}
          <div style={{ display: "flex", marginTop: 6, fontSize: 26, fontWeight: 700, color: "#cbd5e1" }}>{cta}</div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
