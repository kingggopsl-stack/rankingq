import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

// 약관·개인정보처리방침 공통 틀
export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 md:py-12">
      <h1 className="text-2xl font-black tracking-tight md:text-3xl">{title}</h1>
      <p className="mt-2 text-sm text-muted">시행일: {SITE.effectiveDate}</p>
      <div className="legal mt-8 flex flex-col gap-8 text-[15px] leading-relaxed text-gray-800">{children}</div>
    </article>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2.5">
      <h2 className="text-lg font-bold text-ink">{title}</h2>
      {children}
    </section>
  );
}
