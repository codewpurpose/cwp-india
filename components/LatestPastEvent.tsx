import { PAST_EVENT_FALLBACK } from "@/lib/data";
import { Shine, Tilt } from "@/components/Fx";

/** The fallback past event as a wide feature row: photo on one side, details on the other. */
export function LatestPastEvent() {
  const event = PAST_EVENT_FALLBACK;
  return (
    <article className="home-panel home-photo grid md:grid-cols-[1.2fr_1fr]">
      <div className="aspect-[3/2] p-3 md:aspect-auto md:min-h-[24rem]">
        <Tilt
          photo={{ src: event.image, alt: event.imageAlt, width: 1800, height: 1200 }}
          src={`/_next/image?url=${encodeURIComponent(event.image)}&w=1080&q=75`}
        />
      </div>
      <div className="flex flex-col justify-center p-6 md:p-10">
        <p className="home-label"><Shine>Featured past event</Shine></p>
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
