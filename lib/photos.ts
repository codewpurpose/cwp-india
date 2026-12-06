/**
 * Photos from Dublin Hacx, a hackathon in San Ramon, California, that CodeWithPurpose sponsored.
 * Resized to at most 1600px with camera metadata removed. Alt text says what
 * is in the frame and never names anyone.
 */
export type Photo = { src: string; alt: string; width: number; height: number };

function photo(name: string, alt: string, width: number, height: number): Photo {
  return { src: `/dublin-hacx/${name}.jpg`, alt, width, height };
}

export const DUBLIN_PHOTOS = {
  teamLaptops: photo("team-laptops", "Three students coding side by side on laptops", 1600, 1280),
  pairCoding: photo("pair-coding", "Two students working on one laptop together", 1280, 1600),
  teamHuddle: photo("team-huddle", "A team gathered around a laptop, talking through their project", 1280, 1600),
  mentorHelp: photo("mentor-help", "A student explaining an idea to a teammate at a laptop", 1280, 1600),
  codingRoom: photo("coding-room", "A room of students coding at desks with monitors", 1280, 1600),
  thumbsUp: photo("thumbs-up", "A smiling student at a laptop", 1280, 1600),
  headsDown: photo("heads-down", "A student typing on a laptop covered in stickers", 1280, 1600),
  whiteboard: photo("whiteboard", "A student sketching on a whiteboard", 1280, 1600),
  friends: photo("friends", "Three students smiling together on a sofa", 1280, 1600),
  couch: photo("couch", "Black and white photo of students sitting together", 1280, 1600),
  opening: photo("opening", "Students and organisers together in front of the Dublin HacX screen", 1024, 768),
  audience: photo("audience", "Students seated together listening to a talk", 1024, 768),
  presenting: photo("presenting", "A student presenting a plan drawn on a whiteboard", 1600, 1067),
  demo: photo("demo", "A student presenting in front of a screen", 1600, 1067),
  venue: photo("venue", "The hackathon venue, with students working at tables", 1024, 768),
  buildTable: photo("build-table", "Two students building at a table", 1600, 1067),
} satisfies Record<string, Photo>;

/** The order the stills strip runs in. */
export const STILLS: Photo[] = [
  DUBLIN_PHOTOS.teamLaptops,
  DUBLIN_PHOTOS.thumbsUp,
  DUBLIN_PHOTOS.presenting,
  DUBLIN_PHOTOS.teamHuddle,
  DUBLIN_PHOTOS.opening,
  DUBLIN_PHOTOS.whiteboard,
  DUBLIN_PHOTOS.friends,
  DUBLIN_PHOTOS.buildTable,
  DUBLIN_PHOTOS.codingRoom,
  DUBLIN_PHOTOS.demo,
  DUBLIN_PHOTOS.couch,
  DUBLIN_PHOTOS.mentorHelp,
];
