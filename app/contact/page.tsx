import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT_EMAIL, LINKS } from "@/lib/links";
import { inquiryEmail, type InquiryIntent } from "@/lib/inquiries";
import { getChapters } from "@/lib/sanity/queries";
import { DecodeLabel, Spot } from "@/components/Fx";
import { CONTACT_TILES } from "@/lib/hero-tiles";
import { DotGrid } from "@/components/bits/DotGrid";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Get in touch with CodeWithPurpose India. Start a chapter, host a workshop, or just say hello.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string | string[]; chapter?: string | string[] }>;
}) {
  const params = await searchParams;
  const intent: InquiryIntent | undefined =
    params.intent === "join" || params.intent === "start" || params.intent === "host"
      ? params.intent
      : undefined;
  const chapter =
    intent === "join" && typeof params.chapter === "string"
      ? (await getChapters()).find(({ _id }) => _id === params.chapter)?.name
      : undefined;
  const email = intent ? inquiryEmail(intent, chapter) : LINKS.email;
  const hasContactForm = Boolean(process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY);

  return (
    <PageShell>
      <PageHero
        label="Contact us"
        tiles={CONTACT_TILES}
        backdrop={<DotGrid className="h-full w-full" />}
        title="Talk to the India team"
        description={
          "Ask us about chapters, workshops, mentoring, or working together."
        }
      />

      {/* pb matches the landing's final-CTA spacing so the form never sits
          flush against the footer. */}
      <section className="home-wrap pb-16 pt-4 md:pb-28 md:pt-6">
        <div className={hasContactForm ? "grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14" : "mx-auto max-w-3xl"}>
          <div>
            <p className="home-label"><DecodeLabel text="01 / Email" /></p>
            <h2 className="home-heading mt-3 text-[clamp(2rem,3.6vw,3rem)]">
              Email the India <em>team</em>
            </h2>
            <ul className="home-rule-b mt-8">
              <li className="home-rule">
                <a href={email} className="home-row-link flex items-center justify-between gap-4 py-5">
                  <span className="home-row-text home-heading min-w-0 text-[clamp(1.15rem,2.2vw,1.6rem)] [overflow-wrap:anywhere]">
                    {CONTACT_EMAIL}
                  </span>
                  <span aria-hidden="true" className="home-round">→</span>
                </a>
              </li>
              <li className="home-rule">
                <p className="flex flex-wrap items-center justify-between gap-4 py-5 text-[var(--home-ink-soft)]">
                  <span>Join the global community on Discord</span>
                  <a
                    href={LINKS.discord}
                    target="_blank"
                    rel="noreferrer"
                    className="home-btn home-btn-outline"
                  >
                    Discord
                  </a>
                </p>
              </li>
            </ul>
          </div>

          {hasContactForm && (
            <Spot className="home-panel p-6 md:p-10">
              <p className="home-label mb-6"><DecodeLabel text="02 / Message" /></p>
              <ContactForm intent={intent} chapter={chapter} />
            </Spot>
          )}
        </div>
      </section>
    </PageShell>
  );
}
