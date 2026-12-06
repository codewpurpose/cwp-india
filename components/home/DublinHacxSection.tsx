import { LINKS } from "@/lib/links";
import { PAST_EVENT_FALLBACK } from "@/lib/data";
import { DUBLIN_PHOTOS } from "@/lib/photos";
import { SectionTitle } from "@/components/SectionTitle";
import { PhotoMosaic } from "@/components/PhotoMosaic";

const PHOTOS = [
  DUBLIN_PHOTOS.opening,
  DUBLIN_PHOTOS.friends,
  DUBLIN_PHOTOS.teamHuddle,
  DUBLIN_PHOTOS.demo,
  DUBLIN_PHOTOS.mentorHelp,
  DUBLIN_PHOTOS.buildTable,
];

/** Photos from Dublin Hacx in a bento grid, with a line about the event and a link to all events. */
export function DublinHacxSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="home-wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle label="04 / Photos">
            Scenes from Dublin <em>Hacx</em>
          </SectionTitle>
          <div className="max-w-sm md:text-right">
            <p className="leading-relaxed text-[var(--home-ink-soft)]">{PAST_EVENT_FALLBACK.description}</p>
            <a href={LINKS.workshops} className="home-btn home-btn-outline mt-4 inline-flex">See all events</a>
          </div>
        </div>
        <PhotoMosaic photos={PHOTOS} className="mt-10" />
      </div>
    </section>
  );
}
