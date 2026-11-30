import type { PhotoSlot } from "@carpet/ui/photo"
import heroImage from "./assets/hero-bathroom-sink.png"

/**
 * Photos for this site. To add one, put it in src/assets, import it here and
 * set `image`.
 */
export const photos = {
  hero: { id: "PC1", label: "Bathroom vanity with a brass faucet", width: 1672, height: 941, alt: "A white vessel sink with a brushed brass faucet on an oak vanity, beside a frosted window.", image: heroImage },
} satisfies Record<string, PhotoSlot>

/** One photo per service page, keyed by service slug. */
export const servicePhotos: Record<string, PhotoSlot> = {}
