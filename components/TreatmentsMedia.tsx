import Image from "next/image";
import { treatments } from "@/lib/content";

/**
 * The single picture for Treatment focus. The photo always sits underneath;
 * when a video is set it plays over it, muted and looping, and is hidden for
 * anyone who prefers reduced motion so the photo shows instead.
 */
export function TreatmentsMedia({ sizes }: { sizes: string }) {
  const { image, video } = treatments.media;
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-clay">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: image.position }}
      />
      {video ? (
        <video
          className="absolute inset-0 size-full object-cover motion-reduce:hidden"
          style={{ objectPosition: image.position }}
          src={video.src}
          poster={image.src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
