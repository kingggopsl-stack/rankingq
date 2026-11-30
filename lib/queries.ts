import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { serverSupabase } from "./supabase/server";
import type { Ranking, RankingItem } from "./types";

// 홈 카드에 필요한 모양으로 정리한 랭킹
export type RankingSummary = Pick<
  Ranking,
  "id" | "slug" | "category" | "title" | "subtitle" | "editor_note" | "created_at" | "sort_order"
> & {
  coverImage: string | null;
  totalVotes: number;
  itemCount: number;
  top: { name: string; percent: number } | null;
};

type Row = Ranking & { ranking_items: Pick<RankingItem, "name" | "votes" | "image_url">[] };

// 투표수는 1분마다 새로 가져온다. 상세 화면은 실시간이라 홈은 조금 늦어도 괜찮다.
export async function getHomeRankings(): Promise<RankingSummary[]> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 3600 });
  cacheTag("rankings");

  const { data, error } = await serverSupabase()
    .from("rankings")
    .select("*, ranking_items(name, votes, image_url)")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) throw new Error(`랭킹을 불러오지 못했어요: ${error.message}`);

  return (data as Row[]).map((r) => {
    const items = [...r.ranking_items].sort((a, b) => b.votes - a.votes);
    const totalVotes = items.reduce((sum, i) => sum + i.votes, 0);
    const first = items[0];
    return {
      id: r.id,
      slug: r.slug,
      category: r.category,
      title: r.title,
      subtitle: r.subtitle,
      editor_note: r.editor_note,
      created_at: r.created_at,
      sort_order: r.sort_order,
      coverImage: r.cover_image_url ?? first?.image_url ?? null,
      totalVotes,
      itemCount: items.length,
      top: first
        ? { name: first.name, percent: totalVotes ? Math.round((first.votes / totalVotes) * 100) : 0 }
        : null,
    };
  });
}
