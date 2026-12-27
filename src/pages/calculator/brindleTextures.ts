import dark from "./brindle/dark.webp";
import light from "./brindle/light.webp";
import medium from "./brindle/medium.webp";
import type { RedTone } from "./types";

/** Generated hair textures, the size of the dog drawing: the lighter the spot, the more dark hairs. */
export const BRINDLE_TEXTURES: Record<RedTone, string> = { red: light, fawn: light, cream: light, medium, dark };
