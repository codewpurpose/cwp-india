"use client";

import { useEffect, useRef } from "react";
import { CwpLogo } from "@/components/icons";

export type MenuLink = { href: string; label: string };

const FOCUSABLE = 'a[href], button:not([disabled])';

/**
 * The full-screen page list on smaller screens, as a modal dialog: focus moves
 * to the first link on open, everything behind it is made inert, Tab wraps
 * between the links and the close button, and Escape closes it. The caller
 * returns focus to its trigger once it closes.
 */
export function MobileMenu({ links, onClose }: { links: MenuLink[]; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Siblings are the skip link, header, main and footer: shut them off while open.
    const behind = Array.from(dialog.parentElement?.children ?? []).filter(
      (el) => el !== dialog && !el.hasAttribute("inert"),
    );
    behind.forEach((el) => el.setAttribute("inert", ""));
    dialog.querySelector<HTMLElement>("nav a[href]")?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialog.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialog.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    }

    // The overlay is hidden on wide screens, so close it rather than leave the page inert.
    const wide = window.matchMedia("(min-width: 1024px)");
    function onWide() {
      if (wide.matches) onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onWide);
      behind.forEach((el) => el.removeAttribute("inert"));
    };
  }, [onClose]);

  return (
    <div
      ref={dialogRef}
      id="home-mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[var(--home-page)] lg:hidden"
    >
      <div className="home-wrap flex h-16 shrink-0 items-center justify-between md:h-[4.5rem]">
        <span aria-hidden="true">
          <CwpLogo className="cwp-logo-header" />
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex cursor-pointer items-center"
        >
          <span className="home-round">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
            </svg>
          </span>
        </button>
      </div>
      <nav aria-label="Primary" className="flex flex-1">
        <ul className="home-wrap flex flex-col items-center justify-center gap-1 py-10 text-center">
          {links.map((link, index) => (
            <li key={link.label}>
              <a href={link.href} onClick={onClose} className="home-title home-menu-link">
                {index % 2 === 1 ? <em>{link.label}</em> : link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
