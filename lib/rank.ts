// 순위 정렬 기준: 투표 많은 순 → 동점이면 먼저 등록된 순 → 그래도 같으면 id 순.
// 서버와 브라우저가 같은 기준을 써야 동점일 때 순위가 뒤섞이며 ▲▼ 표시가 생기지 않는다.
type Rankable = { id: string; votes: number; created_at: string };

export function byRank(a: Rankable, b: Rankable): number {
  return b.votes - a.votes || a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id);
}
