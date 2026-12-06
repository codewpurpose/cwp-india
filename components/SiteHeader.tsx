"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { CwpLogo } from "@/components/icons";
import { LINKS } from "@/lib/links";

const NAV_LINKS = [
  { href: LINKS.chapters, label: "Chapters" },
  { href: LINKS.workshops, label: "Events" },
  { href: LINKS.contact, label: "Contact" },
  { href: LINKS.about, label: "About" },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /> : <path d="M3 6h10M3 10h10" />}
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

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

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
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="home-mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex cursor-pointer items-center gap-3 lg:hidden"
            >
              <span className="home-round">
                <MenuIcon open={menuOpen} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Outside the header: its backdrop blur would otherwise trap this fixed overlay inside it. */}
      {menuOpen && (
        <nav
          id="home-mobile-menu"
          aria-label="Primary"
          className="fixed inset-0 z-30 overflow-y-auto bg-[var(--home-page)] pt-16 lg:hidden"
        >
          <ul className="home-wrap flex min-h-full flex-col items-center justify-center gap-1 py-10 text-center">
            {[{ href: LINKS.index, label: "Home" }, ...NAV_LINKS, { href: LINKS.join, label: "Volunteer" }].map(
              (link, index) => (
                <li key={link.label}>
                  <a href={link.href} onClick={close} className="home-title home-menu-link">
                    {index % 2 === 1 ? <em>{link.label}</em> : link.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>
      )}
    </>
  );
}
