import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-20 text-center">
      <p className="font-num text-5xl font-bold text-brand">404</p>
      <h1 className="text-xl font-black">페이지를 찾을 수 없어요</h1>
      <p className="text-sm text-muted">주소가 바뀌었거나 투표가 끝난 랭킹일 수 있어요.</p>
      <Link href="/" className="mt-2 inline-flex h-12 items-center rounded-xl bg-brand px-6 font-bold text-white hover:bg-brand-dark">
        전체 랭킹 보기
      </Link>
    </div>
  );
}
