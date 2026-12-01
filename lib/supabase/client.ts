"use client";

// 브라우저용. 투표(cast_vote)는 반드시 이 클라이언트로 브라우저에서 직접 호출한다.
// (DB가 요청 헤더에서 IP를 읽어 중복·연타를 막기 때문에, 서버를 거치면 IP가 Vercel 서버로 바뀐다)
import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabaseEnv } from "./env";

let client: SupabaseClient | null = null;

export function browserSupabase(): SupabaseClient {
  if (!client) {
    const { url, key } = supabaseEnv();
    client = createBrowserClient(url, key);
  }
  return client;
}
