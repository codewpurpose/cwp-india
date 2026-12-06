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
import { WORKSHOPS_TILES } from "@/lib/hero-tiles";
import { DUBLIN_PHOTOS as P } from "@/lib/photos";
import { PhotoMosaic } from "@/components/PhotoMosaic";

const DUBLIN_GALLERY = [P.teamLaptops, P.friends, P.mentorHelp, P.presenting, P.opening, P.venue, P.audience, P.thumbsUp, P.whiteboard, P.demo, P.buildTable, P.codingRoom];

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
        tiles={WORKSHOPS_TILES}
        title={content?.workshopsTitle ?? "Coding workshops in India"}
        description={
          content?.workshopsDescription ??
          "All workshops are free. Sessions may be online or in person."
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
                ? "The event calendar is currently unavailable."
                : "No upcoming workshops are on the calendar yet."}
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
            <h3 className="home-label mt-14 mb-6">Dublin Hacx in photos</h3>
            <PhotoMosaic photos={DUBLIN_GALLERY} />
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
