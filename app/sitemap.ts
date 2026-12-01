import type { MetadataRoute } from "next";
import { getPublishedSlugs } from "@/lib/queries";
import { SITE_URL } from "@/lib/site";

// 검색엔진(네이버·구글)이 공개 랭킹을 빠짐없이 찾아가도록 알려주는 목록
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getPublishedSlugs();
  return [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    ...slugs.map((slug) => ({ url: `${SITE_URL}/r/${slug}`, changeFrequency: "hourly" as const, priority: 0.8 })),
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.1 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.1 },
  ];
}
