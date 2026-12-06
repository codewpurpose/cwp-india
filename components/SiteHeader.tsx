"use client";

import { useCallback, useState, useEffect, useRef } from "react";
import Link from "next/link";
import { CwpLogo } from "@/components/icons";
import { LINKS } from "@/lib/links";
import { MobileMenu } from "@/components/MobileMenu";

const NAV_LINKS = [
  { href: LINKS.chapters, label: "Chapters" },
  { href: LINKS.workshops, label: "Events" },
  { href: LINKS.contact, label: "Contact" },
  { href: LINKS.about, label: "About" },
];

const MENU_LINKS = [
  { href: LINKS.index, label: "Home" },
  ...NAV_LINKS,
  { href: LINKS.join, label: "Volunteer" },
];

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M3 6h10M3 10h10" />
    </svg>
  );
}

/**
 * A quiet cream bar: the logo on the left, small caps links in the middle on
 * wide screens, Donate as the one filled pill, and a round Menu button that
 * opens a full-screen page list on smaller screens.
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const close = useCallback(() => setMenuOpen(false), []);

  // Hand focus back to the Menu button once the menu has closed and the page is live again.
  useEffect(() => {
    if (menuOpen) {
      wasOpen.current = true;
    } else if (wasOpen.current) {
      wasOpen.current = false;
      triggerRef.current?.focus({ preventScroll: true });
    }
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[var(--home-forest)] focus:px-4 focus:py-3 focus:text-sm focus:text-white focus:outline-none"
      >
        Skip to main content
      </a>
      <header className="home-header sticky top-0 z-40">
        <div className="home-wrap flex h-16 items-center justify-between gap-3 md:h-[4.5rem] lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href={LINKS.index}
            className="home-hit-expand flex min-w-0 items-center justify-self-start"
            aria-label="CodeWithPurpose India home"
          >
            <CwpLogo className="cwp-logo-header" />
          </Link>
          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="home-nav-link">
                {link.label}
              </a>
            ))}
            <a href={LINKS.join} className="home-nav-link">
              Volunteer
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2 justify-self-end">
            <a href={LINKS.donate} className="home-btn home-btn-fill whitespace-nowrap">
              Donate<span className="hidden min-[420px]:inline"> Now</span>
            </a>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              aria-label="Open menu"
              className="inline-flex cursor-pointer items-center gap-3 lg:hidden"
            >
              <span className="home-round">
                <MenuIcon />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Outside the header: its backdrop blur would otherwise trap this fixed overlay inside it. */}
      {menuOpen && <MobileMenu links={MENU_LINKS} onClose={close} />}
    </>
  );
}
