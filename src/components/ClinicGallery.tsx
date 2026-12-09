"use client";

import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { MediaImage } from "./MediaImage";
import { Modal } from "./Modal";

const photoSrc = (id: string) => `/images/clinic-${id}.webp`;

export function ClinicGallery() {
  const { t } = useLanguage();
  const clinic = t.clinic;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = clinic.items.find((item) => item.id === selectedId) ?? null;

  return (
    <section id="clinic" className="scroll-mt-24 border-t border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="max-w-2xl text-start">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {clinic.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{clinic.subtext}</p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {clinic.items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-haspopup="dialog"
                aria-label={`${clinic.enlargeLabel}: ${item.label}`}
                className="group relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-hairline bg-slate-100 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-ink"
              >
                <MediaImage
                  src={photoSrc(item.id)}
                  alt={item.alt}
                  label={item.label}
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/75 to-transparent px-4 pb-3 pt-10 text-start text-sm font-medium text-white">
                  {item.label}
                </span>
                <span className="pointer-events-none absolute end-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ZoomIn className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Modal
        open={selected !== null}
        onClose={() => setSelectedId(null)}
        title={selected?.label ?? ""}
        closeLabel={t.details.close}
        widthClassName="w-[min(94vw,560px)]"
      >
        {selected && (
          <div className="relative mx-auto aspect-[3/4] max-h-[76dvh] overflow-hidden rounded-2xl border border-hairline bg-slate-100">
            <MediaImage src={photoSrc(selected.id)} alt={selected.alt} label={selected.label} fit="contain" />
          </div>
        )}
      </Modal>
    </section>
  );
}
