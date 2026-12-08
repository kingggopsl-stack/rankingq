// 엑셀에서 만든 CSV 두 개(content/rankings.csv, content/items.csv)를 읽어
// Supabase SQL Editor 에 붙여넣을 supabase/content.sql 을 만든다.
//
//   npm run content
//
// - 랭킹은 '주소' 기준으로, 후보는 (랭킹주소 + 제품명) 기준으로 찾아 고친다. 없으면 새로 넣는다.
// - 여러 번 실행해도 되고, 이미 받은 투표 수는 건드리지 않는다.
// - CSV 에서 뺀 후보는 투표가 0표일 때만 DB 에서 지운다. (투표를 받은 후보는 기록 보호를 위해 직접 지운다)
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const RANKINGS_CSV = resolve(ROOT, "content/rankings.csv");
const ITEMS_CSV = resolve(ROOT, "content/items.csv");
const OUT = resolve(ROOT, "supabase/content.sql");

// lib/categories.ts 와 같은 목록. 한글 이름으로 적어도 된다.
const CATEGORIES = { living: "리빙", tech: "테크", beauty: "뷰티", food: "푸드", sports: "스포츠" };

const errors = [];
const warnings = [];

// 엑셀의 "CSV UTF-8" 과 그냥 "CSV"(한글 윈도우는 EUC-KR) 둘 다 읽는다.
function readText(path) {
  const buf = readFileSync(path);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buf).replace(/^﻿/, "");
  } catch {
    return new TextDecoder("euc-kr").decode(buf);
  }
}

// 따옴표·쉼표·줄바꿈이 들어간 칸까지 처리하는 CSV 파서
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((v) => v.trim() !== ""));
}

function load(path, columns) {
  if (!existsSync(path)) {
    errors.push(`${path} 파일이 없어요. content/examples 의 예시를 복사해서 만드세요.`);
    return [];
  }
  const [header = [], ...rows] = parseCsv(readText(path));
  const names = header.map((h) => h.trim());
  const missing = columns.filter((c) => !names.includes(c));
  if (missing.length) errors.push(`${path}: 제목 줄에 [${missing.join(", ")}] 칸이 없어요.`);
  return rows.map((cells, i) => {
    const obj = { _line: i + 2 };
    names.forEach((n, j) => (obj[n] = (cells[j] ?? "").trim()));
    return obj;
  });
}

const sql = (v) => (v === null || v === undefined || v === "" ? "null" : `'${String(v).replace(/'/g, "''")}'`);
const isHttps = (v) => /^https:\/\/\S+$/.test(v);

const rankings = load(RANKINGS_CSV, ["주소", "카테고리", "제목", "부제", "에디터코멘트", "커버이미지URL", "순서", "공개"]);
const items = load(ITEMS_CSV, ["랭킹주소", "제품명", "브랜드", "한줄설명", "이미지URL", "가격", "쿠팡링크"]);

const slugs = new Set();
for (const r of rankings) {
  const at = `rankings.csv ${r._line}번째 줄`;
  if (!/^[a-z0-9-]{2,60}$/.test(r.주소)) errors.push(`${at}: 주소 "${r.주소}" 는 영어 소문자·숫자·하이픈(-)만 2~60자로 써주세요.`);
  if (slugs.has(r.주소)) errors.push(`${at}: 주소 "${r.주소}" 가 두 번 나와요.`);
  slugs.add(r.주소);
  const key = Object.entries(CATEGORIES).find(([k, label]) => r.카테고리 === k || r.카테고리 === label)?.[0];
  if (!key) errors.push(`${at}: 카테고리 "${r.카테고리}" 는 ${Object.values(CATEGORIES).join("·")} 중 하나로 써주세요.`);
  r._category = key;
  if (!r.제목) errors.push(`${at}: 제목이 비어 있어요.`);
  if (r.커버이미지URL && !isHttps(r.커버이미지URL)) errors.push(`${at}: 커버이미지URL 은 https:// 로 시작해야 해요.`);
  if (r.순서 && !/^\d+$/.test(r.순서)) errors.push(`${at}: 순서는 숫자로 써주세요.`);
  const pub = r.공개.toUpperCase();
  if (!["Y", "N", "O", "X", ""].includes(pub)) errors.push(`${at}: 공개는 Y 또는 N 으로 써주세요.`);
  r._published = pub === "Y" || pub === "O";
}

const byRanking = new Map();
for (const it of items) {
  const at = `items.csv ${it._line}번째 줄`;
  if (!slugs.has(it.랭킹주소)) errors.push(`${at}: 랭킹주소 "${it.랭킹주소}" 가 rankings.csv 에 없어요.`);
  if (!it.제품명) errors.push(`${at}: 제품명이 비어 있어요.`);
  const list = byRanking.get(it.랭킹주소) ?? [];
  if (list.some((x) => x.제품명 === it.제품명)) errors.push(`${at}: 같은 랭킹에 제품명 "${it.제품명}" 이 두 번 나와요.`);
  list.push(it);
  byRanking.set(it.랭킹주소, list);
  if (it.이미지URL && !isHttps(it.이미지URL)) errors.push(`${at}: 이미지URL 은 https:// 로 시작해야 해요.`);
  if (it.쿠팡링크 && !isHttps(it.쿠팡링크)) errors.push(`${at}: 쿠팡링크는 https:// 로 시작해야 해요.`);
  if (it.쿠팡링크 && !/^https:\/\/(link\.)?coupang\.com\//.test(it.쿠팡링크))
    warnings.push(`${at}: 쿠팡링크가 쿠팡 파트너스 주소(https://link.coupang.com/...)가 아니에요. 수수료가 안 붙을 수 있어요.`);
  if (!it.쿠팡링크) warnings.push(`${at}: "${it.제품명}" 에 쿠팡링크가 없어요. '최저가 보기' 버튼이 안 보여요.`);
  if (!it.이미지URL) warnings.push(`${at}: "${it.제품명}" 에 이미지가 없어요. 회색 상자로 보여요.`);
}
for (const r of rankings) {
  const n = byRanking.get(r.주소)?.length ?? 0;
  if (r._published && n < 3) warnings.push(`랭킹 "${r.주소}": 후보가 ${n}개예요. 공개 랭킹은 3개 이상을 권해요.`);
}

if (errors.length) {
  console.error(`\n고쳐야 할 것 ${errors.length}개 (SQL 을 만들지 않았어요)\n`);
  errors.forEach((e) => console.error("  ✗ " + e));
  console.error("");
  process.exit(1);
}

const out = [
  "-- npm run content 로 만든 파일입니다. 직접 고치지 말고 content/*.csv 를 고친 뒤 다시 만드세요.",
  `-- 만든 시각: ${new Date().toISOString()}`,
  "-- Supabase → SQL Editor 에 전체를 붙여넣고 Run 하세요. 여러 번 실행해도 됩니다. 투표 수는 그대로 남습니다.",
  "",
  "begin;",
  "",
];
for (const r of rankings) {
  out.push(`-- ${r.제목}`);
  out.push(
    `insert into public.rankings (slug, category, title, subtitle, editor_note, cover_image_url, is_published, sort_order)`,
    `values (${sql(r.주소)}, ${sql(r._category)}, ${sql(r.제목)}, ${sql(r.부제)}, ${sql(r.에디터코멘트)}, ${sql(r.커버이미지URL)}, ${r._published}, ${Number(r.순서 || 0)})`,
    `on conflict (slug) do update set category = excluded.category, title = excluded.title, subtitle = excluded.subtitle,`,
    `  editor_note = excluded.editor_note, cover_image_url = excluded.cover_image_url,`,
    `  is_published = excluded.is_published, sort_order = excluded.sort_order;`,
    ""
  );
  for (const it of byRanking.get(r.주소) ?? []) {
    const fields = `brand = ${sql(it.브랜드)}, description = ${sql(it.한줄설명)}, image_url = ${sql(it.이미지URL)}, price_text = ${sql(it.가격)}, affiliate_url = ${sql(it.쿠팡링크)}`;
    out.push(
      `update public.ranking_items i set ${fields}`,
      `  from public.rankings r where r.id = i.ranking_id and r.slug = ${sql(r.주소)} and i.name = ${sql(it.제품명)};`,
      `insert into public.ranking_items (ranking_id, name, brand, description, image_url, price_text, affiliate_url)`,
      `  select r.id, ${sql(it.제품명)}, ${sql(it.브랜드)}, ${sql(it.한줄설명)}, ${sql(it.이미지URL)}, ${sql(it.가격)}, ${sql(it.쿠팡링크)}`,
      `  from public.rankings r where r.slug = ${sql(r.주소)}`,
      `    and not exists (select 1 from public.ranking_items i where i.ranking_id = r.id and i.name = ${sql(it.제품명)});`
    );
  }
  // 표에서 빠진 후보는 아직 투표가 하나도 없을 때만 지운다 (투표를 받은 후보는 직접 지운다)
  const names = (byRanking.get(r.주소) ?? []).map((it) => sql(it.제품명));
  out.push(
    `delete from public.ranking_items i using public.rankings r`,
    `  where r.id = i.ranking_id and r.slug = ${sql(r.주소)} and i.votes = 0` +
      (names.length ? ` and i.name not in (${names.join(", ")});` : ";")
  );
  out.push("");
}
out.push("commit;", "");
out.push("-- 확인: 랭킹별 후보 수와 투표 수");
out.push(
  "select r.sort_order, r.slug, r.title, r.is_published, count(i.id) as 후보수, coalesce(sum(i.votes), 0) as 투표수",
  "from public.rankings r left join public.ranking_items i on i.ranking_id = r.id",
  "group by r.id order by r.sort_order;",
  ""
);
writeFileSync(OUT, out.join("\n"));

console.log(`\n✓ supabase/content.sql 을 만들었어요. (랭킹 ${rankings.length}개, 후보 ${items.length}개)`);
if (warnings.length) {
  console.log(`\n확인해 볼 것 ${warnings.length}개 (SQL 은 만들어졌어요)`);
  warnings.forEach((w) => console.log("  ! " + w));
}
console.log("");
