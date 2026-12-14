import { withBase } from "@/lib/site";

interface BrandMarkProps {
  /** Logical path of a transparent logo PNG, e.g. /images/logo-mark.png (the base path is added automatically). */
  src: string;
  /** Spoken name of the logo; omit when it only decorates text that already names the brand. */
  label?: string;
  /** Give it a width or a height; the other follows from the logo's own proportions. */
  className?: string;
  /** Width / height of the image file. */
  ratio: number;
  /** Which design-panel size slider applies to this logo. */
  scaleVar?: "--dm-logo-mark-scale" | "--dm-logo-full-scale";
}

/**
 * Paints a transparent logo in the current text colour (via a CSS mask), so it follows the palette,
 * the accessibility high-contrast mode instead of staying a fixed navy.
 */
export function BrandMark({ src, label, className = "", ratio, scaleVar = "--dm-logo-mark-scale" }: BrandMarkProps) {
  const url = `url("${withBase(src)}")`;

  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{
        aspectRatio: ratio,
        WebkitMaskImage: url,
        maskImage: url,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        backgroundColor: "var(--logo-color, var(--color-navy))",
        zoom: `var(${scaleVar}, 1)`,
      }}
      className={`inline-block ${className}`}
    />
  );
}

export const LOGO_MARK = { src: "/images/logo-mark.png", ratio: 346 / 420 } as const;
export const LOGO_FULL = { src: "/images/logo-full.png", ratio: 1400 / 1137, scaleVar: "--dm-logo-full-scale" } as const;
