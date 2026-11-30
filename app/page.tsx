// Day 3에 실제 랭킹 데이터로 교체할 임시 홈 화면
export default function Home() {
  const steps = [
    { n: 1, label: "랭킹 고르기" },
    { n: 2, label: "로그인 없이 투표" },
    { n: 3, label: "순위 바로 확인" },
  ];

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6">
      <section className="rounded-2xl bg-ink px-6 py-10 text-white">
        <p className="text-sm font-bold text-orange-300">곧 공개</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight md:text-5xl">
          에디터가 고르고,
          <br />
          우리가 순위를 정합니다.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-300 md:text-base">
          회원가입 없이 버튼 한 번이면 당신의 한 표가 순위에 반영돼요.
        </p>
      </section>

      <section aria-label="이용 방법" className="grid grid-cols-3 gap-2">
        {steps.map((s) => (
          <div
            key={s.n}
            className="flex flex-col items-center gap-1.5 rounded-xl border border-line bg-card px-2 py-3 text-center"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-brand-soft font-num text-sm font-bold text-brand-dark">
              {s.n}
            </span>
            <span className="text-xs font-bold">{s.label}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
