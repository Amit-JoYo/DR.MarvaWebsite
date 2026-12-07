"use client";

import { useLanguage } from "@/lib/language-context";

export function FirstVisit() {
  const { t } = useLanguage();

  return (
    <section id="visit" className="scroll-mt-24 border-t border-hairline bg-sage-soft/70">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="max-w-2xl text-start">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {t.visit.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{t.visit.subtext}</p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.visit.steps.map((step, index) => (
            <li key={step.title} className="glass-card rounded-2xl p-6 text-start">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sage-ink font-serif text-lg font-semibold text-white"
              >
                {index + 1}
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
