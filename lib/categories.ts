// DB의 rankings.category 값 → 화면에 보이는 이름과 색.
// 새 카테고리를 쓰려면 여기에 한 줄 추가한다. (없는 값은 회색으로 그대로 보인다)
export const CATEGORIES: Record<string, { label: string; chip: string }> = {
  living: { label: "리빙", chip: "bg-amber-100 text-amber-900" },
  tech: { label: "테크", chip: "bg-violet-100 text-violet-900" },
  beauty: { label: "뷰티", chip: "bg-pink-100 text-pink-900" },
  food: { label: "푸드", chip: "bg-green-100 text-green-900" },
  sports: { label: "스포츠", chip: "bg-blue-100 text-blue-900" },
};

export function categoryOf(key: string) {
  return CATEGORIES[key] ?? { label: key, chip: "bg-gray-100 text-gray-800" };
}
