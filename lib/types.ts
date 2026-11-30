// supabase/migrations 의 테이블 모양. 스키마를 바꾸면 여기도 같이 바꾼다.

export type Ranking = {
  id: string;
  slug: string;
  category: string;
  title: string;
  subtitle: string | null;
  editor_note: string | null;
  cover_image_url: string | null;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type RankingItem = {
  id: string;
  ranking_id: string;
  name: string;
  brand: string | null;
  description: string | null;
  image_url: string | null;
  price_text: string | null;
  affiliate_url: string | null;
  votes: number;
  created_at: string;
};

export type VoteResult =
  | { ok: true; votes: number }
  | { ok: false; reason: "already_voted" | "rate_limited" | "not_found" | "bad_device" };

export type ShareChannel = "copy" | "native" | "kakao" | "other";
