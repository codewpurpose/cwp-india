import { inquiryHref } from "@/lib/inquiries";
import { LINKS } from "@/lib/links";
import { AccentLast } from "@/components/Title";
import { DecodeLabel, Magnetic, StarButton } from "@/components/Fx";

export function FinalCtaSection({
  label,
  title,
  description,
  className = "pt-4",
}: {
  /** Numbered mono label, e.g. "04 / Learn". */
  label?: string;
  title?: string;
  description?: string;
  /** Top spacing; the default suits a light section above. */
  className?: string;
}) {
  const hasCustomCopy = Boolean(title || description);
  const heading =
    title ?? (hasCustomCopy ? "Learn with CodeWithPurpose" : "Bring a workshop to your school");

  return (
    <section id="join" className={`scroll-mt-24 pb-16 md:pb-28 ${className}`}>
      <div className="home-wrap text-center">
        {label && <p className="home-label home-label-center"><DecodeLabel text={label} /></p>}
        <h2 className="home-title mx-auto mt-5 max-w-5xl text-[clamp(2.4rem,7vw,5.5rem)]">
          <AccentLast text={heading} />
        </h2>
        <p className="home-lede mx-auto mt-6 max-w-xl text-[clamp(1.05rem,1.6vw,1.25rem)]">
          {description ?? (hasCustomCopy ? "Browse our free coding courses." : "Tell us where you meet and what your students would like to learn.")}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <Magnetic>
            <StarButton href={hasCustomCopy ? LINKS.courses : inquiryHref("host")}>
              {hasCustomCopy ? "Explore courses" : "Ask about hosting"}
            </StarButton>
          </Magnetic>
          <a href={LINKS.donate} className="home-btn home-btn-outline">
            Donate
          </a>
        </div>
      </div>
    </section>
  );
}
