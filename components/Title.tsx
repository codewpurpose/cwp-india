import type { ReactNode } from "react";

/**
 * Sets the last word of a heading in the green italic accent, so headings
 * that come from Sanity as plain strings still get the house look without
 * changing their words.
 */
export function AccentLast({ text }: { text: string }) {
  const trimmed = text.trim();
  const cut = trimmed.lastIndexOf(" ");
  if (cut < 0) return <em>{trimmed}</em>;
  return (
    <>
      {trimmed.slice(0, cut)} <em>{trimmed.slice(cut + 1)}</em>
    </>
  );
}

/** Headline lines that rise out of a mask on load, one after another. */
export function RiseLines({ lines }: { lines: ReactNode[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <span key={index} className="home-rise">
          <span style={{ "--line": index } as React.CSSProperties}>{line}</span>
        </span>
      ))}
    </>
  );
}
