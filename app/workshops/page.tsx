import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PageHero, PageSection } from "@/components/PageHero";
import { WorkshopCard } from "@/components/WorkshopCard";
import { LatestPastEvent } from "@/components/LatestPastEvent";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { getSiteContent, getWorkshopSchedule } from "@/lib/sanity/queries";
import { inquiryHref } from "@/lib/inquiries";
import { LINKS } from "@/lib/links";
import { showsPastFallback } from "@/lib/workshop-schedule";

export const metadata: Metadata = {
  alternates: { canonical: "/workshops" },
  title: "Events",
  description:
    "Free coding workshops and community events run by CodeWithPurpose India chapters across the country.",
};

export default async function WorkshopsPage() {
  const [schedule, content] = await Promise.all([
    getWorkshopSchedule(),
    getSiteContent(),
  ]);
  const { upcoming, past } = schedule ?? { upcoming: [], past: [] };

  return (
    <PageShell>
      <PageHero
        label={content?.workshopsEyebrow ?? "Workshops & events"}
        title={content?.workshopsTitle ?? "Coding workshops in India"}
        description={
          content?.workshopsDescription ??
          "Find free online and in-person coding workshops from CodeWithPurpose India."
        }
      >
        <a href={inquiryHref("host")} className="home-btn home-btn-outline">
          Host a workshop
        </a>
      </PageHero>

      <PageSection className="pt-4 md:pt-6">
        <Reveal>
          <SectionTitle label="01 / Upcoming">
            Upcoming <em>events</em>
          </SectionTitle>
        </Reveal>
        {upcoming.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((workshop) => (
              <WorkshopCard key={workshop._id} workshop={workshop} upcoming />
            ))}
          </div>
        ) : (
          <div className="home-rule home-rule-b mt-8 flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
            <p className="home-lede max-w-xl text-[1.15rem]">
              {schedule === null
                ? "The event calendar is currently unavailable. Contact us to ask about upcoming workshops."
                : "There are no upcoming events listed. You can still take a free course or ask about hosting a workshop."}
            </p>
            <div className="flex flex-wrap gap-2">
              <a href={LINKS.contact} className="home-btn home-btn-fill">
                Ask about events
              </a>
              <a href={LINKS.courses} className="home-btn home-btn-outline">
                Explore free courses
              </a>
            </div>
          </div>
        )}
      </PageSection>

      <PageSection className="pt-0 md:pt-0">
        <Reveal>
          <SectionTitle label="02 / Past">
            Past <em>events</em>
          </SectionTitle>
        </Reveal>
        {showsPastFallback(past) ? (
          <div className="mt-8">
            <LatestPastEvent />
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {past.map((workshop) => (
              <WorkshopCard key={workshop._id} workshop={workshop} />
            ))}
          </div>
        )}
      </PageSection>
    </PageShell>
  );
}
