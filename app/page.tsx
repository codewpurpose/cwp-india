import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroSection } from "@/components/home/HeroSection";
import { StatementSection } from "@/components/home/StatementSection";
import { CoreFocusSection } from "@/components/home/CoreFocusSection";
import { DublinHacxSection } from "@/components/home/DublinHacxSection";
import { ChaptersSection } from "@/components/home/ChaptersSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { StillsStrip } from "@/components/StillsStrip";
import { Marquee, Sparks } from "@/components/Fx";
import { STILLS } from "@/lib/photos";
import { getChapters, getSiteContent } from "@/lib/sanity/queries";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [content, chapters] = await Promise.all([getSiteContent(), getChapters()]);

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="home-flow">
        <Sparks>
        <HeroSection />
        <StillsStrip photos={STILLS} label="From Dublin Hacx" note="A hackathon sponsored by CodeWithPurpose" />
        <StatementSection />
        <CoreFocusSection />
        <div className="py-6 text-[var(--home-forest)] md:py-10">
          <Marquee
            rows={["Free coding workshops ✦ Led by students ✦ Beginners welcome ✦ "]}
            className="home-title px-3 text-[clamp(2.6rem,7vw,6rem)] italic"
          />
        </div>
        <DublinHacxSection />
        <ChaptersSection
          showPageLink
          chapters={chapters}
          title={content?.chaptersTitle}
        />
        <FinalCtaSection
          className="pt-16 md:pt-28"
          label="06 / Learn"
          title={content?.ctaTitle ?? "Learn at your own pace"}
          description={content?.ctaDescription ?? "Explore free coding courses from the global CodeWithPurpose team."}
        />
        </Sparks>
      </main>
      <SiteFooter />
    </>
  );
}
