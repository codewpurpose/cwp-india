import Image from "next/image";
import { LINKS } from "@/lib/links";
import { RiseLines } from "@/components/Title";
import { Badge, DecodeLabel, Glare, Magnetic } from "@/components/Fx";

const HEADLINE_LINES = ["Free coding", <em key="em">workshops</em>, "across India"];

export function HeroSection() {
  return (
    <section className="relative pt-10 md:pt-16">
      <Badge text="FREE CODING • LED BY STUDENTS • " size={112} className="absolute top-40 right-[6%] hidden text-[var(--home-ink)] lg:block xl:right-[9%]" />
      <div className="home-wrap flex flex-col items-center text-center">
        <p className="home-label home-label-center"><DecodeLabel text="01 / Workshops" /></p>
        <h1 className="home-title mt-5 text-[clamp(3rem,10vw,8.5rem)]">
          <RiseLines lines={HEADLINE_LINES} />
        </h1>
        <p className="home-lede mt-7 max-w-2xl text-[clamp(1.1rem,1.8vw,1.35rem)]">
          Learn alongside other students, or help bring a workshop to your school or college.
          All our workshops are free.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Magnetic><a href={LINKS.workshops} className="home-btn home-btn-fill">Find a workshop</a></Magnetic>
          <a href={LINKS.chapters} className="home-btn home-btn-outline">Join or start a chapter</a>
        </div>
        <figure className="home-panel home-photo mt-12 w-full max-w-5xl text-left md:mt-16">
          <Glare>
            <Image src="/workshops/community-workshop.jpg" alt="Students learning together at a CodeWithPurpose workshop" width={1400} height={1050} priority className="aspect-[4/3] w-full object-cover md:aspect-[16/9]" />
          </Glare>
          <figcaption className="home-tag">
            <span className="home-mono text-[0.72rem] text-[var(--home-link-green)]">01</span>
            A CodeWithPurpose workshop
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
