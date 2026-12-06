import Image from "next/image";
import type { Workshop } from "@/lib/sanity/types";
import { LINKS } from "@/lib/links";
import { urlFor } from "@/lib/sanity/client";
import { Spot } from "@/components/Fx";

function formatDate(iso: string) {
  const d = new Date(iso);
  const date = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(d);
  const time = new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(d);
  return { date, time };
}

export function WorkshopCard({
  workshop,
  upcoming = false,
}: {
  workshop: Workshop;
  upcoming?: boolean;
}) {
  const { date, time } = formatDate(workshop.date);
  const posterUrl = workshop.poster
    ? urlFor(workshop.poster)?.width(800).height(450).url()
    : null;
  let venueUrl: string | null = null;
  if (workshop.venue) {
    try {
      const url = new URL(workshop.venue);
      if (url.protocol === "https:" || url.protocol === "http:") venueUrl = url.href;
    } catch {
      // A venue can also be a school or other place name.
    }
  }

  return (
    <Spot className="home-panel home-photo flex flex-col">
    <article className="flex flex-1 flex-col">
      {posterUrl && (
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={posterUrl}
            alt={workshop.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="home-chip">{workshop.city}</span>
          {workshop.mode && (
            <span className="home-chip">
              {workshop.mode === "online" ? "Online" : "In-person"}
            </span>
          )}
        </div>
        <h3 className="home-heading mt-4 text-[1.45rem]">
          {workshop.title}
        </h3>
        <time dateTime={workshop.date} className="home-mono mt-3 block text-[0.78rem] uppercase tracking-[0.06em] text-[var(--home-link-green)]">
          {date} · {time} IST
        </time>
        {workshop.venue && (
          <p className="mt-1 text-xs text-[var(--home-ink-quiet)]">
            {venueUrl ? <a href={venueUrl} className="underline underline-offset-2">{workshop.venue}</a> : workshop.venue}
          </p>
        )}
        <p className="mt-3 flex-1 text-sm leading-[1.6] text-[var(--home-ink-soft)]">
          {workshop.description}
        </p>
        {workshop.topics && workshop.topics.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {workshop.topics.map((t) => (
              <span
                key={t}
                className="rounded-full border border-dashed border-[var(--home-hairline-strong)] px-2.5 py-1 text-[11px] text-[var(--home-ink-quiet)]"
              >
                {t}
              </span>
            ))}
          </div>
        )}
        {upcoming && (
          <a
            href={workshop.registrationUrl || LINKS.contact}
            className="home-btn home-btn-fill mt-5 self-start"
          >
            {workshop.registrationUrl ? "Register" : "Ask how to attend"}
          </a>
        )}
      </div>
    </article>
    </Spot>
  );
}
