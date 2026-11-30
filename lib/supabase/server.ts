import "server-only";

// 서버 컴포넌트·라우트용 읽기 클라이언트. 로그인이 없으므로 쿠키를 다루지 않는다.
import { createClient } from "@supabase/supabase-js";
import { supabaseEnv } from "./env";

export function serverSupabase() {
  const { url, key } = supabaseEnv();
  return createClient(url, key, { auth: { persistSession: false } });
}
