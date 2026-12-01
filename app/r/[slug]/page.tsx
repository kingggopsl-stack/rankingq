import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { categoryOf } from "@/lib/categories";
import { getPublishedSlugs, getRanking } from "@/lib/queries";
import RankingBoard from "@/components/RankingBoard";
import ShareButton from "@/components/ShareButton";

const suggestUrl = process.env.NEXT_PUBLIC_SUGGEST_URL || "#";

// 지금 있는 랭킹은 빌드할 때 미리 만들고, 나중에 추가한 랭킹은 처음 열릴 때 만든다.
// (Cache Components 규칙상 최소 1개가 필요해서, 랭킹이 없으면 없는 주소를 하나 넣는다)
export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/r/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const r = await getRanking(slug);
  if (!r) return { title: "랭킹을 찾을 수 없어요 · 랭킹큐" };
  const description = r.editor_note ?? r.subtitle ?? "로그인 없이 투표하고 실시간 순위를 확인하세요.";
  return {
    title: `${r.title} · 랭킹큐`,
    description,
    openGraph: { title: `${r.title} | 실시간 투표`, description, url: `/r/${slug}` },
  };
}

export default async function RankingPage({ params }: PageProps<"/r/[slug]">) {
  const { slug } = await params;
  const r = await getRanking(slug);
  if (!r) notFound();

  const cat = categoryOf(r.category);

  return (
    <div className="mx-auto max-w-3xl pb-28">
      <section className="border-b border-line bg-card">
        {r.cover_image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={r.cover_image_url} alt="" className="block h-[170px] w-full object-cover md:h-[240px]" />
        )}
        <div className="flex flex-col gap-3 px-4 pt-3 pb-5">
          <Link
            href="/"
            className="-ml-2 inline-flex h-11 w-fit items-center gap-0.5 pr-2 text-sm font-bold text-muted hover:text-ink"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
            전체 랭킹
          </Link>
          <div className="flex flex-wrap gap-1.5">
            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${cat.chip}`}>{cat.label}</span>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-bold text-gray-700">에디터 픽</span>
          </div>
          <h1 className="text-[26px] leading-tight font-black tracking-tight md:text-3xl">{r.title}</h1>
          {r.subtitle && <p className="-mt-1 text-sm text-muted">{r.subtitle}</p>}
          {r.editor_note && (
            <div className="flex gap-2.5 rounded-xl bg-bg p-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">
                에디터
              </span>
              <p className="text-[13px] leading-relaxed text-gray-700">{r.editor_note}</p>
            </div>
          )}
          <ShareButton rankingId={r.id} title={r.title} />
        </div>
      </section>

      <RankingBoard rankingId={r.id} initialItems={r.items} suggestUrl={suggestUrl} />
    </div>
  );
}
