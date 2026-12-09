# Required Image Assets

Drop real files at these exact paths and they activate automatically (no code changes needed) — each placeholder's `<img>` tag already points here.

| Path                                       | Usage                                  | Aspect ratio         |
| ------------------------------------------ | -------------------------------------- | -------------------- |
| `/public/images/logo-mark.png`             | MR monogram (header, hero signature)   | Transparent, any     |
| `/public/images/logo-full.png`             | Full-name logo (footer)                | Transparent, any     |
| `/public/images/dr-marva-portrait.webp`    | Hero physician portrait                | `4:5`                |
| `/public/images/result-{id}-before.webp`   | Gallery before/after card — "before" photo | `3:4`            |
| `/public/images/result-{id}-after.webp`    | Gallery before/after card — "after" photo  | `3:4`            |
| `/public/images/clinic-{id}.webp`          | Gallery single photo (e.g. `lips`, `jawline`, `chin`, `cheekbones`, `neck`, `prp`) | `3:4` |

Until a file exists at a given path, the site shows a dashed placeholder with the expected path and a localized label instead of a broken image.

## Adding a photo to the gallery

The gallery is one carousel that mixes single photos and before/after pairs.

1. Add the file(s): `clinic-{id}.webp` for a single photo, or `result-{id}-before.webp` and `result-{id}-after.webp` for a pair (pick a short `id`).
2. In `src/lib/translations.he.ts` **and** `src/lib/translations.en.ts`, add one entry to `gallery.items` with `kind: "photo"` or `kind: "pair"`, the same `id`, a short `label` and an `alt` text.

The gallery shows all cards side by side when they fit. With more than four (fewer on smaller screens) it becomes a slow, endless loop that can be dragged, and that pauses on hover, focus, touch or the on-page pause button (and stays still for visitors who prefer reduced motion). Clicking a card opens the enlarged photo (a before/after pair opens side by side); clicking the hero portrait enlarges it too.
