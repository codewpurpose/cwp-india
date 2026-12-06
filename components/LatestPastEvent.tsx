import Image from "next/image";
import { PAST_EVENT_FALLBACK } from "@/lib/data";
import { Glare } from "@/components/Fx";

/** The fallback past event as a wide feature row: photo on one side, details on the other. */
export function LatestPastEvent() {
  const event = PAST_EVENT_FALLBACK;
  return (
    <article className="home-panel home-photo grid md:grid-cols-[1.2fr_1fr]">
      <Glare>
        <Image
          src={event.image}
          alt={event.imageAlt}
          width={1800}
          height={1200}
          sizes="(max-width: 768px) 100vw, 55vw"
          className="aspect-[3/2] h-full w-full object-cover"
        />
      </Glare>
      <div className="flex flex-col justify-center p-6 md:p-10">
        <p className="home-label">Featured past event</p>
        <h3 className="home-title mt-4 text-[clamp(2.4rem,5vw,4.5rem)]">
          Dublin <em>Hacx</em>
        </h3>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="home-chip">{event.city}</span>
          <span className="home-chip">{event.kind}</span>
        </div>
        <p className="mt-5 max-w-md leading-relaxed text-[var(--home-ink-soft)]">
          {event.description}
        </p>
      </div>
    </article>
  );
}
