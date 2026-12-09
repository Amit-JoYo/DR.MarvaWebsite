"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { BrandMark, LOGO_MARK } from "./BrandMark";

export function Header() {
  const { t, lang, otherLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const brand = t.brand.full;
  const linkClassName = "text-sm font-medium text-navy/80 transition-colors hover:text-sage-ink";
  const mobileLinkClassName = `${linkClassName} flex min-h-11 w-full items-center`;

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-porcelain/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <Link href={`/${lang}/`} prefetch={false} className="flex shrink-0 items-center gap-3">
          <BrandMark {...LOGO_MARK} className="h-14 sm:h-16" />
          <span className="font-serif text-base font-semibold tracking-tight text-navy sm:text-lg">
            <span className="sm:hidden">{t.brand.short}</span>
            <span className="hidden sm:inline">{brand}</span>
          </span>
        </Link>

        <nav aria-label={t.a11y.mainNavLabel} className="hidden items-center gap-6 lg:flex xl:gap-8">
          {t.nav.map((link) => (
            <Link key={link.href} href={`/${lang}/${link.href}`} prefetch={false} className={linkClassName}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href={`/${otherLang}/`}
            prefetch={false}
            hrefLang={otherLang}
            lang={otherLang}
            aria-label={t.header.langSwitchAria}
            className="inline-flex min-h-11 items-center rounded-full border border-hairline bg-white/60 px-4 text-sm font-medium text-navy transition-colors hover:border-sage-ink hover:text-sage-ink"
          >
            {t.header.langToggleLabel}
          </Link>
          <a
            href={getWhatsAppLink(t.contact.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center rounded-full bg-navy px-5 text-sm font-medium text-white transition-colors hover:bg-sage-ink lg:inline-flex"
          >
            {t.header.cta}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={t.header.menuLabel}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-white/60 text-navy lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={t.a11y.mainNavLabel}
          className="border-t border-hairline bg-porcelain/95 px-6 py-3 lg:hidden"
        >
          <div className="flex flex-col items-start">
            {t.nav.map((link) => (
              <Link
                key={link.href}
                href={`/${lang}/${link.href}`}
                prefetch={false}
                onClick={() => setMenuOpen(false)}
                className={mobileLinkClassName}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
