import Image from "next/image";
import type { Photo } from "@/lib/photos";
import { Shine } from "@/components/Fx";

function Still({ photo, hidden = false }: { photo: Photo; hidden?: boolean }) {
  return (
    <li className="home-still" aria-hidden={hidden || undefined}>
      <Image
        src={photo.src}
        alt={hidden ? "" : photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(max-width: 768px) 60vw, 22rem"
        className="h-full w-auto"
      />
    </li>
  );
}

/**
 * A strip of photos that slides slowly sideways, edge to edge, and pauses
 * under the pointer. The list runs twice so the loop has no seam; the second
 * copy is hidden from screen readers. With reduced motion it stays still and
 * scrolls by hand instead.
 */
export function StillsStrip({ photos, label, note }: { photos: Photo[]; label: string; note?: string }) {
  return (
    <section aria-label={label} className="py-10 md:py-14">
      <div className="home-wrap flex items-baseline justify-between gap-4">
        <p className="home-label"><Shine>{label}</Shine></p>
        {note && <p className="home-label !hidden before:!hidden md:!flex">{note}</p>}
      </div>
      <div className="home-stills mt-6">
        <ul className="home-stills-track">
          {photos.map((photo) => (
            <Still key={photo.src} photo={photo} />
          ))}
          {photos.map((photo) => (
            <Still key={`${photo.src}-again`} photo={photo} hidden />
          ))}
        </ul>
      </div>
    </section>
  );
}
