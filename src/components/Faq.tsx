"use client";

import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

/** Native <details> keeps the questions keyboard- and screen-reader-friendly with no extra scripting. */
export function Faq() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="scroll-mt-24 border-t border-hairline">
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <div className="text-start">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {t.faq.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{t.faq.subtext}</p>
        </div>

        <div className="mt-10 space-y-3">
          {t.faq.items.map((item) => (
            <details key={item.question} className="glass-card group rounded-2xl text-start">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-4 text-base font-medium text-navy [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-sage-ink transition-transform group-open:rotate-180"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </summary>
              <p className="px-6 pb-5 text-sm leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
