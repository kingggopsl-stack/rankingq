import { NextResponse, type NextRequest } from "next/server";
import { serverSupabase } from "@/lib/supabase/server";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// '최저가 보기' → 클릭을 기록하고 제휴(쿠팡) 링크로 보낸다.
// 화면에 쿠팡 주소를 직접 걸지 않고 이 주소를 거치게 해서 클릭 수를 셀 수 있다.
export async function GET(request: NextRequest, { params }: RouteContext<"/go/[itemId]">) {
  const { itemId } = await params;
  const home = new URL("/", request.url);
  if (!UUID.test(itemId)) return NextResponse.redirect(home);

  const sb = serverSupabase();
  const { data: item } = await sb.from("ranking_items").select("affiliate_url").eq("id", itemId).maybeSingle();
  const target = item?.affiliate_url;
  if (!target || !/^https:\/\//.test(target)) return NextResponse.redirect(home);

  // 기록이 실패해도 사용자는 쇼핑몰로 보낸다
  const deviceId = request.cookies.get("rq_device")?.value ?? null;
  await sb.rpc("log_click", { p_item_id: itemId, p_device_id: deviceId }).then(
    () => undefined,
    () => undefined
  );

  const res = NextResponse.redirect(target, 302);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}
