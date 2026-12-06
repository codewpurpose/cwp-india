import Image from "next/image";
import type { Photo } from "@/lib/photos";
import { Glare } from "@/components/Fx";
import { AnimatedContent } from "@/components/bits/AnimatedContent";

/** Grid spans for each slot, repeating every six photos: one large, then a mix. */
const SLOTS = [
  "col-span-2 row-span-2 md:col-span-4",
  "col-span-1 row-span-2 md:col-span-2",
  "col-span-1 row-span-2 md:col-span-2",
  "col-span-2 md:col-span-2 md:row-span-2",
  "col-span-2 md:col-span-2",
  "col-span-2 md:col-span-2",
];

/**
 * A bento grid of photos with the glare hover. Every photo keeps its
 * description; the grid crops them to fit and keeps faces near the top.
 */
export function PhotoMosaic({ photos, className = "" }: { photos: Photo[]; className?: string }) {
  return (
    <ul className={`grid auto-rows-[9rem] grid-cols-2 gap-3 md:auto-rows-[11rem] md:grid-cols-6 md:gap-4 ${className}`}>
      {photos.map((photo, index) => (
        <li key={photo.src} className={`home-panel home-photo ${SLOTS[index % SLOTS.length]}`}>
          <AnimatedContent delay={(index % SLOTS.length) * 70} className="h-full">
          <Glare>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 768px) 100vw, 40vw"
              className="h-full w-full object-cover object-[50%_30%]"
            />
          </Glare>
          </AnimatedContent>
        </li>
      ))}
    </ul>
  );
}
