"use client";

import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { Pause, Play } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import type { GalleryItem } from "@/lib/types";
import { BeforeAfterImage, resultImagePaths } from "./BeforeAfterImage";
import { GalleryPhoto, galleryPhotoPath } from "./GalleryPhoto";
import { MediaImage } from "./MediaImage";
import { Modal } from "./Modal";

const CARD_GAP_PX = 24; // matches the me-6 spacing on each card
const SPEED_PX_PER_SECOND = 35;
const EDGE_TOLERANCE_PX = 4;
const DRAG_THRESHOLD_PX = 6;

/** Native scrolling takes over when the visitor asked for less motion (OS setting or the accessibility menu). */
function motionDisabled() {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("a11y-nomotion")
  );
}

export function Gallery() {
  const { t } = useLanguage();
  const gallery = t.gallery;
  const items = gallery.items;
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [loop, setLoop] = useState({ active: false, setWidth: 0 });
  const [userPaused, setUserPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  // The loop is driven from JS (not a CSS animation) so a drag can move the same position the autoplay uses.
  const positionRef = useRef(0);
  const pausedRef = useRef(false);
  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);
  const dragRef = useRef<{ pointerId: number; startX: number; startPosition: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);

  useEffect(() => {
    pausedRef.current = userPaused;
  }, [userPaused]);

  // Loop only when the cards don't all fit; otherwise show them as a static row.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(() => {
      // Cards differ in width (the before/after pair is double), so add up the first set of cards.
      const first = Array.from(viewport.querySelectorAll("li")).slice(0, items.length);
      if (first.length === 0) return;
      const setWidth = first.reduce((sum, card) => sum + card.getBoundingClientRect().width + CARD_GAP_PX, 0);
      setLoop({
        active: setWidth - CARD_GAP_PX > viewport.clientWidth + EDGE_TOLERANCE_PX,
        setWidth,
      });
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [items.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (!loop.active) {
      track.style.transform = "";
      return;
    }

    // Distance travelled grows in the reading direction: leftwards in LTR, rightwards in RTL.
    const direction = getComputedStyle(track).direction === "rtl" ? 1 : -1;
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 100) / 1000;
      last = now;

      if (motionDisabled()) {
        positionRef.current = 0;
        track.style.transform = "";
      } else {
        const autoplay = !pausedRef.current && !hoveredRef.current && !focusedRef.current && !dragRef.current;
        if (autoplay) positionRef.current += SPEED_PX_PER_SECOND * elapsed;
        positionRef.current = ((positionRef.current % loop.setWidth) + loop.setWidth) % loop.setWidth;
        track.style.transform = `translate3d(${direction * positionRef.current}px, 0, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [loop.active, loop.setWidth]);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!loop.active || motionDisabled()) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition: positionRef.current,
      moved: false,
    };
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track || drag.pointerId !== event.pointerId) return;
    const delta = event.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD_PX) return;
      drag.moved = true;
      // Capture only once it is a real drag, so a plain tap still reaches the card's button.
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    const direction = getComputedStyle(track).direction === "rtl" ? 1 : -1;
    positionRef.current = drag.startPosition + direction * delta;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (drag.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
      setDragging(false);
    }
  }

  function handleFocus() {
    focusedRef.current = true;
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) focusedRef.current = false;
  }

  // Second copy makes the loop seamless; it is hidden from assistive tech and focus.
  const cards = loop.active ? [...items, ...items] : items;
  const pairPaths = selected?.kind === "pair" ? resultImagePaths(selected.id) : null;

  return (
    <section id="gallery" className="scroll-mt-24 border-t border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {gallery.heading}
          </h2>
          {loop.active && (
            <button
              type="button"
              onClick={() => setUserPaused((value) => !value)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline bg-white/70 px-4 py-2 text-sm font-medium text-navy transition-colors hover:border-sage-ink hover:text-sage-ink"
            >
              {userPaused ? (
                <Play className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
              {userPaused ? gallery.playLabel : gallery.pauseLabel}
            </button>
          )}
        </div>

        <div
          ref={viewportRef}
          data-marquee
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") hoveredRef.current = true;
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") hoveredRef.current = false;
          }}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onDragStart={(event) => event.preventDefault()}
          onClickCapture={(event) => {
            // A drag that ends over a card must not also open it.
            if (suppressClickRef.current) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
          className={`mt-8 overflow-hidden [container-type:inline-size] motion-reduce:touch-auto motion-reduce:overflow-x-auto ${
            loop.active
              ? `touch-pan-y select-none [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] ${
                  dragging ? "[&_*]:!cursor-grabbing" : "cursor-grab"
                }`
              : ""
          }`}
        >
          <ul ref={trackRef} className={`flex w-max py-2 ${loop.active ? "will-change-transform" : ""}`}>
            {cards.map((item, index) => {
              const isCopy = index >= items.length;
              return (
                <li
                  key={`${item.kind}-${item.id}-${isCopy ? "copy" : "main"}`}
                  aria-hidden={isCopy || undefined}
                  inert={isCopy}
                  className={`me-6 shrink-0 motion-reduce:data-[copy]:hidden ${
                    item.kind === "pair"
                      ? "w-[calc(140cqw+1.5rem)] sm:w-[100cqw] lg:w-[calc((100cqw-1.5rem)/2)]"
                      : "w-[70cqw] sm:w-[calc((100cqw-1.5rem)/2)] lg:w-[calc((100cqw-4.5rem)/4)]"
                  }`}
                  data-copy={isCopy || undefined}
                >
                  <article className="glass-card flex h-full flex-col rounded-2xl p-3 text-start">
                    {item.kind === "pair" ? (
                      <BeforeAfterImage
                        id={item.id}
                        alt={item.alt}
                        label={item.label}
                        beforeLabel={gallery.beforeLabel}
                        afterLabel={gallery.afterLabel}
                        enlargeLabel={gallery.enlargeLabel}
                        onOpen={() => setSelected(item)}
                      />
                    ) : (
                      <GalleryPhoto
                        id={item.id}
                        alt={item.alt}
                        label={item.label}
                        enlargeLabel={gallery.enlargeLabel}
                        onOpen={() => setSelected(item)}
                      />
                    )}
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.label ?? ""}
        closeLabel={t.details.close}
        widthClassName={pairPaths ? "w-[min(94vw,900px)]" : "w-[min(94vw,560px)]"}
      >
        {selected && pairPaths && (
          <div className="text-start">
            <h3 className="pe-14 font-serif text-2xl font-semibold text-navy">{selected.label}</h3>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
              {(
                [
                  [pairPaths.before, gallery.beforeLabel],
                  [pairPaths.after, gallery.afterLabel],
                ] as const
              ).map(([src, label]) => (
                <figure key={src}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-hairline bg-slate-100">
                    <MediaImage
                      src={src}
                      alt={`${selected.alt} — ${label}`}
                      label={`${selected.label} · ${label}`}
                      fit="contain"
                    />
                  </div>
                  <figcaption className="mt-2 text-sm font-medium text-navy">{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
        {selected && !pairPaths && (
          <div className="relative mx-auto aspect-[3/4] max-h-[76dvh] overflow-hidden rounded-2xl border border-hairline bg-slate-100">
            <MediaImage
              src={galleryPhotoPath(selected.id)}
              alt={selected.alt}
              label={selected.label}
              fit="contain"
            />
          </div>
        )}
      </Modal>
    </section>
  );
}
