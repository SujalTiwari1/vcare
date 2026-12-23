import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { services } from "./services";

/**
 * Photo registry. Drop a file with the matching name into /public/images/ (AVIF, WebP, JPG or PNG)
 * and rebuild: the site picks it up automatically. Until then a tinted placeholder is shown.
 * Shot descriptions and sizes are listed in PHOTOS.md.
 */
const EXTENSIONS = [".avif", ".webp", ".jpg", ".jpeg", ".png"];

// Evaluated once at build time (pages are static), never per request.
function findPhoto(name: string): string | null {
  for (const ext of EXTENSIONS) {
    if (existsSync(path.join(process.cwd(), "public", "images", name + ext))) return `/images/${name}${ext}`;
  }
  return null;
}

/** `position` is the CSS object-position: move it if a crop cuts off a face. */
function photo(file: string, alt: string, position = "50% 30%") {
  return { file, alt, position, src: findPhoto(file) };
}

export type Photo = ReturnType<typeof photo>;

export const photos = {
  hero: photo("hero-caregiver-elderly", "A V Care caregiver being welcomed at the front door of a family home, with an elderly man seated inside"),
  why: photo("why-families-caregiver", "A V Care caregiver walking arm in arm with a smiling elderly man at home"),
  jobs: photo("jobs-caregiver", "Four smiling V Care team members in green and white uniforms"),
};

/** Optional thumbnails for the service rows: a row shows one only when its file exists. */
export const servicePhotos: Record<string, Photo> = Object.fromEntries(
  services.map((s) => [s.slug, photo(`service-${s.slug}`, `${s.name} at home`)]),
);
