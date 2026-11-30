import type { PhotoSlot } from "@carpet/ui/photo"
import heroImage from "./assets/hero-farmhouse-sink.png"

/**
 * Photos for this site. To add one, put it in src/assets, import it here and
 * set `image`.
 */
export const photos = {
  hero: { id: "PW1", label: "Farmhouse sink under a pine-view window", width: 1672, height: 941, alt: "A white farmhouse sink with a polished nickel faucet on sage green cabinets and a marble counter, under a window looking out on tall pines.", image: heroImage },
} satisfies Record<string, PhotoSlot>

/** One photo per service page, keyed by service slug. */
export const servicePhotos: Record<string, PhotoSlot> = {}
