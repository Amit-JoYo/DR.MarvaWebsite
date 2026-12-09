"use client";

import { ZoomIn } from "lucide-react";
import { MediaImage } from "./MediaImage";

export function resultImagePaths(id: string) {
  return {
    before: `/images/result-${id}-before.webp`,
    after: `/images/result-${id}-after.webp`,
  };
}

interface BeforeAfterImageProps {
  id: string;
  alt: string;
  label: string;
  beforeLabel: string;
  afterLabel: string;
  enlargeLabel: string;
  onOpen: () => void;
}

/** The before and after photos side by side, so the comparison is clear on touch screens too. Click enlarges both. */
export function BeforeAfterImage({
  id,
  alt,
  label,
  beforeLabel,
  afterLabel,
  enlargeLabel,
  onOpen,
}: BeforeAfterImageProps) {
  const { before, after } = resultImagePaths(id);
  const panels = [
    { src: before, caption: beforeLabel, first: true },
    { src: after, caption: afterLabel, first: false },
  ];

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${enlargeLabel}: ${label}`}
      className="group relative grid w-full flex-1 cursor-zoom-in grid-cols-2 gap-2 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-ink"
    >
      {panels.map(({ src, caption, first }) => (
        <span
          key={src}
          className="relative block aspect-[3/4] overflow-hidden rounded-xl border border-hairline bg-slate-100"
        >
          <MediaImage
            src={src}
            alt={`${alt} — ${caption}`}
            label={`${label} · ${caption}`}
            imgClassName="transition-transform duration-500 group-hover:scale-105"
          />
          {first && (
            <span className="pointer-events-none absolute start-3 top-3 rounded-full border border-hairline bg-white/90 px-3 py-1 text-xs font-medium text-sage-ink shadow-sm backdrop-blur-sm">
              {label}
            </span>
          )}
          <span className="pointer-events-none absolute bottom-3 start-3 rounded-full bg-navy/85 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {caption}
          </span>
        </span>
      ))}
      <span className="pointer-events-none absolute end-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <ZoomIn className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </span>
    </button>
  );
}
