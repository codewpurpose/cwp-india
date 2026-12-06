import Image from "next/image";
import { inquiryHref } from "@/lib/inquiries";
import { SectionTitle } from "@/components/SectionTitle";
import { Glare, Magnetic } from "@/components/Fx";

export function CoreFocusSection() {
  return (
    <section id="focus" className="scroll-mt-24">
      <div className="home-wrap grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <SectionTitle label="02 / Host">
            Bring a workshop to your <em>community</em>
          </SectionTitle>
          <p className="mt-5 max-w-lg leading-relaxed text-[var(--home-ink-soft)]">
            Tell us where your school or college is and what your students want to learn.
            We’ll use that to talk through what kind of workshop would fit.
          </p>
          <Magnetic className="mt-7 inline-block"><a href={inquiryHref("host")} className="home-btn home-btn-fill inline-flex">Host a workshop</a></Magnetic>
        </div>
        <figure className="home-panel home-photo">
          <Glare>
            <Image src="/workshops/dublin-hackathon.jpg" alt="Students working together at a hackathon" width={1800} height={1200} className="aspect-[3/2] w-full object-cover" />
          </Glare>
          <figcaption className="home-tag">
            <span className="home-mono text-[0.72rem] text-[var(--home-link-green)]">02</span>
            Dublin Hacx, sponsored by CodeWithPurpose
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
