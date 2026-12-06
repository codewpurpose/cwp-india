import { LINKS } from "@/lib/links";
import { DUBLIN_PHOTOS } from "@/lib/photos";
import { RiseLines } from "@/components/Title";
import { DecodeLabel, Magnetic, PhotoFan, Rotating, StarButton } from "@/components/Fx";
import { PhotoTiles, type Tile } from "@/components/PhotoTiles";

const HEADLINE_LINES = ["Free coding", <em key="em">workshops</em>, "across India"];

const COMMUNITY_WORKSHOP = {
  src: "/workshops/community-workshop.jpg",
  alt: "",
  width: 1400,
  height: 1050,
};

/* Kept to the outer fifth on each side so they never sit on the headline. */
const TILES: Tile[] = [
  { photo: DUBLIN_PHOTOS.thumbsUp, place: "left-[3%] top-6 w-[8.5rem] xl:left-[6%]", drift: 160, tilt: -3 },
  { photo: COMMUNITY_WORKSHOP, place: "left-[1.5%] top-[17rem] w-[12rem] xl:left-[4%]", drift: 90, tilt: 2 },
  { photo: DUBLIN_PHOTOS.whiteboard, place: "left-[9%] top-[33rem] w-[7rem] xl:left-[12%]", drift: 220, tilt: -4 },
  { photo: DUBLIN_PHOTOS.opening, place: "right-[2.5%] top-10 w-[12rem] xl:right-[5%]", drift: 120, tilt: 3 },
  { photo: DUBLIN_PHOTOS.friends, place: "right-[5%] top-[21rem] w-[9rem] xl:right-[8%]", drift: 200, tilt: -2 },
  { photo: DUBLIN_PHOTOS.presenting, place: "right-[11%] top-[36rem] w-[8rem] xl:right-[15%]", drift: 260, tilt: 4 },
];

export function HeroSection() {
  return (
    <section className="relative pt-10 pb-4 md:pt-16 lg:min-h-[44rem]">
      <PhotoTiles tiles={TILES} />
      <div className="home-wrap relative flex flex-col items-center text-center">
        <p className="home-label home-label-center"><DecodeLabel text="01 / Workshops" /></p>
        <h1 className="home-title mt-5 text-[clamp(3rem,10vw,8.5rem)]">
          <RiseLines lines={HEADLINE_LINES} />
        </h1>
        <p className="home-lede home-intro-up mt-7 max-w-2xl text-[clamp(1.1rem,1.8vw,1.35rem)]" style={{ "--d": 1 } as React.CSSProperties}>
          You don’t need coding experience to join. Come learn alongside other students.
        </p>
        <div className="home-intro-up mt-8 flex flex-wrap justify-center gap-2" style={{ "--d": 2 } as React.CSSProperties}>
          <Magnetic><StarButton href={LINKS.workshops}>Find a workshop</StarButton></Magnetic>
          <a href={LINKS.chapters} className="home-btn home-btn-outline">Join or start a chapter</a>
        </div>
        <p className="home-lede home-intro-up mt-7 text-[clamp(1.15rem,1.9vw,1.4rem)]" style={{ "--d": 3 } as React.CSSProperties}>
          Workshops that are <Rotating texts={["free", "led by students", "beginner-friendly"]} />
        </p>
        <PhotoFan
          photos={[DUBLIN_PHOTOS.thumbsUp, DUBLIN_PHOTOS.teamHuddle, DUBLIN_PHOTOS.friends, DUBLIN_PHOTOS.whiteboard, DUBLIN_PHOTOS.pairCoding]}
          className="home-intro-up mt-8 flex justify-center [--d:4] lg:hidden"
        />
        <div aria-hidden="true" className="home-cue mt-12 hidden lg:block" />
      </div>
    </section>
  );
}
