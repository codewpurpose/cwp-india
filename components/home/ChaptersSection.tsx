import Link from "next/link";
import { inquiryHref } from "@/lib/inquiries";
import { LINKS } from "@/lib/links";
import type { Chapter } from "@/lib/sanity/types";
import { SectionTitle } from "@/components/SectionTitle";
import { AccentLast } from "@/components/Title";

export function ChaptersSection({
  chapters,
  title,
  label = "05 / Chapters",
  description = "Tell us your city or school and whether you want to join or start a chapter.",
  showPageLink = false,
}: {
  chapters: Chapter[];
  title?: string;
  label?: string;
  description?: string;
  /** Adds a link to the full Chapters page (for the home page). */
  showPageLink?: boolean;
}) {
  return (
    <section id="chapters" aria-labelledby="chapters-title" className="home-dark scroll-mt-16 py-16 md:py-24">
      <div className="home-wrap grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionTitle id="chapters-title" label={label}>
            <AccentLast text={title ?? "Find or start a local chapter"} />
          </SectionTitle>
          <p className="mt-5 max-w-md text-[var(--home-ink-soft)]">{description}</p>
          {showPageLink && (
            <Link href={LINKS.chapters} className="home-arrow-link mt-7 inline-flex">
              See the Chapters page <span className="home-arrow" aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        <div className="lg:col-span-7">
          <ul className="home-rule-b">
            <li className="home-rule">
              <a href={LINKS.discord} target="_blank" rel="noreferrer" className="home-row-link chapter-row">
                <span className="chapter-row-icon" aria-hidden="true"><DiscordIcon /></span>
                <span className="home-row-text home-heading flex-1 text-[clamp(1.4rem,2.4vw,1.9rem)]">Join Discord</span>
                <span aria-hidden="true" className="home-row-text text-xl">→</span>
              </a>
            </li>
            <li className="home-rule">
              <a href={LINKS.email} className="home-row-link chapter-row">
                <span className="chapter-row-icon" aria-hidden="true"><MailIcon /></span>
                <span className="home-row-text min-w-0 flex-1">
                  <span className="home-heading block text-[clamp(1.4rem,2.4vw,1.9rem)]">Email the team</span>
                  <span className="mt-1 block text-sm text-[var(--home-ink-quiet)] [overflow-wrap:anywhere]">team@codewithpurpose.org</span>
                </span>
                <span aria-hidden="true" className="home-row-text text-xl">→</span>
              </a>
            </li>
          </ul>
          {chapters.length > 0 && (
            <div className="mt-12">
              <h3 className="home-label">Chapters accepting members</h3>
              <ul className="home-rule-b mt-4">
                {chapters.map(({ _id, name, location }) => (
                  <li key={_id} className="home-rule flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-5">
                    <div className="min-w-0">
                      <h4 className="home-heading text-xl">{name}</h4>
                      <p className="mt-1 text-[var(--home-ink-soft)]">{location}</p>
                    </div>
                    <Link
                      href={inquiryHref("join", _id)}
                      aria-label={`Ask to join ${name}`}
                      className="home-btn home-btn-outline"
                    >
                      Ask to join
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function DiscordIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.7 5.3A18 18 0 0 0 15.3 4l-.5 1a16 16 0 0 0-5.6 0l-.5-1a18 18 0 0 0-4.4 1.3C1.5 9.5.8 13.7 1.2 17.8a18 18 0 0 0 5.4 2.7l1.2-1.9-1.8-.9.4-.3a13 13 0 0 0 11.2 0l.4.3-1.8.9 1.2 1.9a18 18 0 0 0 5.4-2.7c.5-4.7-.8-8.8-3.1-12.5ZM8.6 15.4c-1.1 0-2-1-2-2.2 0-1.3.9-2.3 2-2.3s2 1 2 2.3c0 1.2-.9 2.2-2 2.2Zm6.8 0c-1.1 0-2-1-2-2.2 0-1.3.9-2.3 2-2.3s2 1 2 2.3c0 1.2-.9 2.2-2 2.2Z" /></svg>;
}

function MailIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
}
