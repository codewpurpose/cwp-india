import type { Tile } from "@/components/PhotoTiles";
import { DUBLIN_PHOTOS as P, type Photo } from "@/lib/photos";

/* Four tiles per inner page, two each side, held in the outer eighth of the
 * screen so they clear even the longest titles. Only shown from 1280px up. */
function corners(a: Photo, b: Photo, c: Photo, d: Photo): Tile[] {
  return [
    { photo: a, place: "left-[1.5%] top-6 w-[7rem] 2xl:left-[5%]", drift: 150, tilt: -3 },
    { photo: b, place: "left-[3%] top-[19rem] w-[8rem] 2xl:left-[8%]", drift: 230, tilt: 2 },
    { photo: c, place: "right-[1.5%] top-12 w-[8rem] 2xl:right-[5%]", drift: 120, tilt: 3 },
    { photo: d, place: "right-[3.5%] top-[20rem] w-[7rem] 2xl:right-[8%]", drift: 260, tilt: -2 },
  ];
}

export const WORKSHOPS_TILES = corners(P.audience, P.thumbsUp, P.presenting, P.whiteboard);
export const ABOUT_TILES = corners(P.friends, P.venue, P.teamLaptops, P.couch);
export const CHAPTERS_TILES = corners(P.teamHuddle, P.codingRoom, P.pairCoding, P.demo);
export const CONTACT_TILES = corners(P.mentorHelp, P.buildTable, P.opening, P.headsDown);
