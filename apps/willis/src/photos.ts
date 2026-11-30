import type { PhotoSlot } from "@carpet/ui/photo"
import heroImage from "./assets/hero-reading-chair.png"

/**
 * Planned photos for Willis (clean modern new builds and lake cottages,
 * blue hour and overcast light, navy accents). To add a real photo, put it
 * in src/assets, import it at the top of this file and set `image`.
 */
export const photos = {
  hero: { id: "L1", label: "Sunlit room with fresh carpet and a leather chair", width: 1672, height: 941, alt: "Morning sun across clean, freshly cleaned carpet in a bright room, with a leather armchair by a window looking out on pine trees and a rail fence.", image: heroImage },
  local: { id: "L2", label: "Lake cottage screened porch door into a carpeted den", width: 1536, height: 864, alt: "A screened porch door opening into a carpeted den in a Lake Conroe cottage." },
} satisfies Record<string, PhotoSlot>

/** One photo per service page, keyed by service slug. */
export const servicePhotos: Record<string, PhotoSlot> = {}
