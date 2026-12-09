"use client";

import { GraduationCap, MapPin, ShieldCheck, Stethoscope } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { IconBadge } from "./IconBadge";

const CREDENTIAL_ICONS = [GraduationCap, GraduationCap, Stethoscope];

export function About() {
  const { t } = useLanguage();
  const about = t.about;

  return (
    <section id="about" className="scroll-mt-24 border-t border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="text-start md:col-span-6">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              {about.heading}
            </h2>
            <div className="mt-6 space-y-4">
              {about.story.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-6 text-start md:col-span-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-serif text-xl font-semibold text-navy">{about.credentialsTitle}</h3>
              <ul className="mt-5 space-y-5">
                {about.credentials.map((item, index) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <IconBadge icon={CREDENTIAL_ICONS[index] ?? GraduationCap} />
                    <div>
                      <p className="text-base font-medium text-navy">{item.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.detail}</p>
                    </div>
                  </li>
                ))}
                <li className="flex items-start gap-4">
                  <IconBadge icon={ShieldCheck} />
                  <div>
                    <p className="text-base font-medium text-navy">{about.brandsTitle}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">{about.brandsText}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <IconBadge icon={MapPin} />
                <div>
                  <h3 className="text-base font-medium text-navy">{about.placesTitle}</h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {about.places.map((place) => (
                      <li
                        key={place}
                        className="rounded-full border border-hairline bg-mist px-3 py-1 text-sm font-medium text-sage-ink"
                      >
                        {place}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-muted">{about.placesNote}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
