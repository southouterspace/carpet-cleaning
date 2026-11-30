import type { PhotoSlot } from "@carpet/ui/photo"
import heroImage from "./assets/hero-garage.png"

/**
 * Photos for this site. To add one, put it in src/assets, import it here and
 * set `image`. Slots without an image render nothing unless the
 * photoPlaceholders flag is on.
 */
export const photos: Record<string, PhotoSlot> = {
  hero: { id: "EC1", label: "Garage with a wall EV charger next to the breaker panel", width: 1672, height: 941, alt: "A clean garage with a wall-mounted EV charger beside the breaker panel, its door open to a pine-lined street at dusk.", image: heroImage },
}

/** One photo per service page, keyed by service slug. */
export const servicePhotos: Record<string, PhotoSlot> = {}
