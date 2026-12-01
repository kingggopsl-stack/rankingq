import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // /go/ 는 쿠팡으로 넘기는 주소라 검색 결과에 나올 필요가 없다.
    rules: { userAgent: "*", allow: "/", disallow: "/go/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
