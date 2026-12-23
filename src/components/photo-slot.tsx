import Image from "next/image";
import type { Photo } from "@/lib/photos";

const showLabel = process.env.NODE_ENV !== "production";

/**
 * A photo frame. Shows the real photo (next/image) when the file exists in /public/images,
 * otherwise a flat shape. The "Photo needed" label only appears in development.
 */
export function PhotoSlot({ photo, className = "", sizes, priority = false }: { photo: Photo; className?: string; sizes: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-photo bg-line ${className}`}>
      {photo.src ? (
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition: photo.position }} />
      ) : (
        showLabel && (
          <p aria-hidden="true" className="absolute inset-0 grid place-content-center px-4 text-center text-sm text-ink">
            Photo needed
            <span className="block">{photo.file}</span>
          </p>
        )
      )}
    </div>
  );
}
