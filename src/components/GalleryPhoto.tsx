"use client";

import { ZoomIn } from "lucide-react";
import { MediaImage } from "./MediaImage";

export function galleryPhotoPath(id: string) {
  return `/images/clinic-${id}.webp`;
}

interface GalleryPhotoProps {
  id: string;
  alt: string;
  label: string;
  enlargeLabel: string;
  onOpen: () => void;
}

/** A single photo card, styled like the before/after card so the two sit together in one row. */
export function GalleryPhoto({ id, alt, label, enlargeLabel, onOpen }: GalleryPhotoProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${enlargeLabel}: ${label}`}
      className="group relative block aspect-[3/4] w-full flex-1 cursor-zoom-in overflow-hidden rounded-2xl border border-hairline bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-ink"
    >
      <MediaImage
        src={galleryPhotoPath(id)}
        alt={alt}
        label={label}
        imgClassName="transition-transform duration-500 group-hover:scale-105"
      />
      <span className="pointer-events-none absolute start-3 top-3 rounded-full border border-hairline bg-white/90 px-3 py-1 text-xs font-medium text-sage-ink shadow-sm backdrop-blur-sm">
        {label}
      </span>
      <span className="pointer-events-none absolute bottom-3 end-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <ZoomIn className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </span>
    </button>
  );
}
