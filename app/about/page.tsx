import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PageHero, PageSection } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { getFaqs } from "@/lib/sanity/queries";
import { LINKS } from "@/lib/links";
import { ABOUT_TIMELINE, LEADERSHIP } from "@/lib/data";
import { ABOUT_TILES } from "@/lib/hero-tiles";
import { STILLS } from "@/lib/photos";
import { StillsStrip } from "@/components/StillsStrip";
import { CountUp } from "@/components/bits/CountUp";

/** Shows a title with its first number counting up, e.g. "more than 150 countries". */
function WithCount({ text }: { text: string }) {
  const match = text.match(/\d+/);
  if (!match || match.index === undefined) return <>{text}</>;
  return (
    <>
      {text.slice(0, match.index)}
      <CountUp to={Number(match[0])} />
      {text.slice(match.index + match[0].length)}
    </>
  );
}

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the students behind CodeWithPurpose India and learn about our free coding workshops and chapters.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | CodeWithPurpose India",
    description:
      "Meet the India chapter of CodeWithPurpose, a student-run nonprofit offering free coding education.",
    type: "website",
  },
};

export default async function AboutPage() {
  const faqs = await getFaqs();

  return (
    <PageShell>
      <PageHero
        label="People & history"
        tiles={ABOUT_TILES}
        title="About CodeWithPurpose India"
        description="Meet the students behind the India chapter and see how it got started."
      >
        <a href={LINKS.chapters} className="home-btn home-btn-fill">
          Join or start a chapter
        </a>
        <a href={LINKS.home} className="text-sm font-semibold underline underline-offset-4 hover:text-[var(--home-forest)]">
          Visit CodeWithPurpose
        </a>
      </PageHero>

      <StillsStrip photos={STILLS} label="From Dublin Hacx" note="A hackathon sponsored by CodeWithPurpose" />

      {/* Team — first thing after the hero, mirroring the global about page. */}
      <PageSection id="team" className="pt-4 md:pt-6">
        <Reveal>
          <SectionTitle label="01 / Team" className="mb-10 max-w-2xl md:mb-12">
            The CWP India <em>team</em>
          </SectionTitle>
        </Reveal>
        {LEADERSHIP.map((person) => (
          <Reveal key={person.name} delay={80}>
            <div className="home-rule flex flex-col gap-8 py-10 sm:flex-row sm:items-center md:gap-12">
              <div className="relative w-full max-w-[240px] shrink-0 self-center sm:self-start">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rotate-[2deg] rounded-md bg-[var(--home-leaf)]"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={person.photo}
                  alt={`${person.name}, ${person.role}`}
                  loading="lazy"
                  decoding="async"
                  className="relative aspect-square w-full rounded-md object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="home-label">{person.role}</p>
                <h3 className="home-heading mt-2 text-[clamp(1.8rem,3vw,2.4rem)]">{person.name}</h3>
                <p className="mt-4 max-w-2xl leading-relaxed text-[var(--home-ink-soft)]">
                  {person.bio}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <a href={person.linkedin} target="_blank" rel="noreferrer" className="home-btn home-btn-outline">
                    LinkedIn
                  </a>
                  <a href={person.instagram} target="_blank" rel="noreferrer" className="home-btn home-btn-outline">
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
        <div className="home-rule home-rule-b flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8">
          <div className="max-w-2xl">
            <h3 className="home-heading text-2xl">CodeWithPurpose co-founders</h3>
            <p className="mt-2 text-[var(--home-ink-soft)]">
              CodeWithPurpose was founded by Samanyu Goyal, Shreyan Mitra, and Bruhatt Rao.
            </p>
          </div>
          <a href={LINKS.aboutGlobal} className="home-arrow-link">
            Meet the global team <span className="home-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </PageSection>

      {/* How we got here — a night band with dashed rows. */}
      <section id="story" className="home-dark scroll-mt-16 py-16 md:py-24">
        <div className="home-wrap">
          <Reveal>
            <SectionTitle label="02 / Our story" className="mb-10 max-w-2xl md:mb-14">
              How CodeWithPurpose reached <em>India</em>
            </SectionTitle>
          </Reveal>
          <Reveal delay={100}>
            <ol className="home-rule-b">
              {ABOUT_TIMELINE.map((t, i) => (
                <li
                  key={t.title}
                  className="home-rule grid gap-2 py-8 md:grid-cols-[14rem_1fr] md:items-baseline md:gap-8 md:py-10"
                >
                  <p className="home-label">
                    {String(i + 1).padStart(2, "0")} / {t.when}
                  </p>
                  <div>
                    <h3 className="home-heading text-[clamp(1.4rem,2.4vw,1.9rem)]">
                      <WithCount text={t.title} />
                    </h3>
                    <p className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-[var(--home-ink-soft)] md:text-base">
                      {t.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <PageSection id="faq">
        <div className="mx-auto max-w-3xl">
          <SectionTitle label="03 / FAQ" className="mb-8">
            Frequently asked <em>questions</em>
          </SectionTitle>
          <FaqAccordion items={faqs} />
        </div>
      </PageSection>

      <FinalCtaSection label="04 / Host" />
    </PageShell>
  );
}
