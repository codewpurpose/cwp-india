import type { Workshop } from "@/lib/sanity/types";

/** Split events by their explicit end or, for legacy entries, the end of their start day in India. */
export function splitWorkshops(workshops: Workshop[], now: number) {
  const indiaOffset = 330 * 60 * 1000;
  const events = workshops
    .map((workshop) => {
      const startsAt = Date.parse(workshop.date);
      const explicitEnd = workshop.endDate ? Date.parse(workshop.endDate) : NaN;
      const endOfIndiaDay = Math.floor((startsAt + indiaOffset) / 86400000 + 1) * 86400000 - indiaOffset;
      const endsAt = Number.isFinite(explicitEnd) && explicitEnd > startsAt ? explicitEnd : endOfIndiaDay;
      return { workshop, startsAt, endsAt };
    })
    .filter(({ startsAt }) => Number.isFinite(startsAt))
    .sort((a, b) => a.startsAt - b.startsAt);

  return {
    upcoming: events
      .filter(({ workshop, endsAt }) => workshop.status === "upcoming" && endsAt > now)
      .map(({ workshop }) => workshop),
    past: events
      .filter(({ workshop, endsAt }) => workshop.status === "past" || endsAt <= now)
      .reverse()
      .map(({ workshop }) => workshop),
  };
}

/** The hardcoded fallback event shows only while the CMS lists no past events. */
export function showsPastFallback(past: Workshop[]) {
  return past.length === 0;
}
