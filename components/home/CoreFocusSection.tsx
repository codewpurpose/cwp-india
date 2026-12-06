import Image from "next/image";
import { ScrollReveal } from "@/components/bits/ScrollReveal";
import { inquiryHref } from "@/lib/inquiries";
import { DUBLIN_PHOTOS, type Photo } from "@/lib/photos";
import { SectionTitle } from "@/components/SectionTitle";
import { Glare, Magnetic, Tilt } from "@/components/Fx";
import { Parallax } from "@/components/PhotoTiles";

function CollagePhoto({ photo, className, sizes }: { photo: Photo; className: string; sizes: string }) {
  return (
    <div className={`home-panel home-photo shadow-[0_24px_48px_-24px_rgb(30_60_44/0.5)] ${className}`}>
      <Glare>
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={sizes} className="h-full w-full object-cover" />
      </Glare>
    </div>
  );
}

/** Host a workshop: the pitch on one side, three overlapping photos drifting at different depths on the other. */
export function CoreFocusSection() {
  return (
    <section id="focus" className="scroll-mt-24 pt-10 pb-24 md:pt-16 md:pb-28">
      <div className="home-wrap grid items-center gap-12 md:grid-cols-[1fr_1.15fr] md:gap-14">
        <div>
          <SectionTitle label="03 / Host">
            Bring a workshop to your <em>community</em>
          </SectionTitle>
          <ScrollReveal
            className="mt-5 max-w-lg leading-relaxed text-[var(--home-ink-soft)]"
            text="Tell us where your school or college is and what your students want to learn. We’ll use that to talk through what kind of workshop would fit."
          />
          <Magnetic className="mt-7 inline-block"><a href={inquiryHref("host")} className="home-btn home-btn-fill inline-flex">Host a workshop</a></Magnetic>
        </div>
        <figure className="home-collage">
          <Parallax speed={18} className="absolute top-0 left-0 aspect-[5/4] w-[70%]">
            <Tilt photo={DUBLIN_PHOTOS.teamLaptops} src="/_next/image?url=%2Fdublin-hacx%2Fteam-laptops.jpg&w=828&q=75" />
          </Parallax>
          <Parallax speed={54} className="absolute top-[32%] right-0 w-[44%]">
            <CollagePhoto photo={DUBLIN_PHOTOS.pairCoding} className="aspect-[4/5]" sizes="(max-width: 768px) 44vw, 24vw" />
          </Parallax>
          <Parallax speed={90} className="absolute bottom-0 left-[6%] w-[34%]">
            <CollagePhoto photo={DUBLIN_PHOTOS.headsDown} className="aspect-square" sizes="(max-width: 768px) 34vw, 18vw" />
          </Parallax>
          <figcaption className="home-tag absolute right-0 bottom-0 z-10 rounded-full shadow-md">
            <span className="home-mono text-[0.72rem] text-[var(--home-link-green)]">02</span>
            Dublin Hacx, sponsored by CodeWithPurpose
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
