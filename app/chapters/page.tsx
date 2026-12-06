import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PageHero, PageSection } from "@/components/PageHero";
import { SectionTitle } from "@/components/SectionTitle";
import { ChaptersSection } from "@/components/home/ChaptersSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Spot } from "@/components/Fx";
import { AnimatedContent } from "@/components/bits/AnimatedContent";
import { getChapters, getFaqs, getSiteContent } from "@/lib/sanity/queries";
import { INQUIRIES, inquiryHref, type InquiryIntent } from "@/lib/inquiries";
import { CHAPTERS_TILES } from "@/lib/hero-tiles";

export const metadata: Metadata = {
  title: "Chapters",
  description:
    "Join a CodeWithPurpose India chapter near you, or start one at your school or college.",
  alternates: { canonical: "/chapters" },
  openGraph: {
    title: "Chapters | CodeWithPurpose India",
    description: "Join a CodeWithPurpose India chapter near you, or start one at your school or college.",
    type: "website",
  },
};

const PATHS: InquiryIntent[] = ["join", "start"];

export default async function ChaptersPage() {
  const [content, chapters, faqs] = await Promise.all([getSiteContent(), getChapters(), getFaqs()]);
  const chapterFaqs = faqs.filter((item) => /chapter/i.test(item.q));

  return (
    <PageShell>
      <PageHero
        label="Chapters"
        tiles={CHAPTERS_TILES}
        title={content?.chaptersTitle ?? "Find or start a local chapter"}
        description="Tell us your city or school and whether you want to join or start a chapter."
      >
        <a href={inquiryHref("join")} className="home-btn home-btn-fill">{INQUIRIES.join.label}</a>
        <a href={inquiryHref("start")} className="home-btn home-btn-outline">{INQUIRIES.start.label}</a>
      </PageHero>

      {/* Two ways in: join one, or start one. */}
      <PageSection id="ways" className="pt-4 md:pt-6">
        <SectionTitle label="01 / Get involved" className="mb-10 max-w-2xl">
          Join one or <em>start one</em>
        </SectionTitle>
        <div className="grid gap-5 md:grid-cols-2">
          {PATHS.map((intent, index) => (
            <AnimatedContent key={intent} delay={index * 120} className="h-full">
              <Spot className="home-panel flex h-full flex-col p-7 md:p-9">
                <p className="home-label">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="home-heading mt-3 text-[clamp(1.6rem,2.6vw,2.1rem)]">{INQUIRIES[intent].label}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-[var(--home-ink-soft)]">{INQUIRIES[intent].guidance}</p>
                <a href={inquiryHref(intent)} className="home-arrow-link mt-7 inline-flex">
                  {INQUIRIES[intent].label} <span className="home-arrow" aria-hidden="true">→</span>
                </a>
              </Spot>
            </AnimatedContent>
          ))}
        </div>
      </PageSection>

      <ChaptersSection
        chapters={chapters}
        label="02 / Talk to us"
        title="Ask the India team"
        description="Not sure yet? Join our Discord or email the team with your city or school."
      />

      {chapterFaqs.length > 0 && (
        <PageSection id="faq">
          <div className="mx-auto max-w-3xl">
            <SectionTitle label="03 / FAQ" className="mb-8">
              Chapter <em>questions</em>
            </SectionTitle>
            <FaqAccordion items={chapterFaqs} />
          </div>
        </PageSection>
      )}

      <FinalCtaSection label={chapterFaqs.length > 0 ? "04 / Host" : "03 / Host"} />
    </PageShell>
  );
}
