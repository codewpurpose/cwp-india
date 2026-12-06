import Image from "next/image";
import { inquiryHref } from "@/lib/inquiries";
import { SectionTitle } from "@/components/SectionTitle";

export function CoreFocusSection() {
  return (
    <section id="focus" className="scroll-mt-24">
      <div className="home-wrap grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <SectionTitle label="02 / Host">
            Bring a workshop to your <em>community</em>
          </SectionTitle>
          <p className="mt-5 max-w-lg leading-relaxed text-[var(--home-ink-soft)]">
            Our workshops are led by students and welcome beginners. If you would like
            to host one at your school or college, tell us where you are and what
            your students want to learn.
          </p>
          <a href={inquiryHref("host")} className="home-btn home-btn-fill mt-7 inline-flex">Host a workshop</a>
        </div>
        <figure className="home-panel home-photo">
          <div className="overflow-hidden">
            <Image src="/workshops/dublin-hackathon.jpg" alt="Students working together at a hackathon in Dublin" width={1800} height={1200} className="aspect-[3/2] w-full object-cover" />
          </div>
          <figcaption className="home-tag">
            <span className="home-mono text-[0.72rem] text-[var(--home-link-green)]">02</span>
            A Dublin hackathon sponsored by CodeWithPurpose
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
