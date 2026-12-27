import type { Pigment } from "./genetics";
import type { RedTone } from "./types";

export const PIGMENT_COLORS: Record<Pigment, { coat: string; nose: string; eye: string }> = {
  black: { coat: "#38322f", nose: "#1b1817", eye: "#8a4b1e" },
  blue: { coat: "#76828d", nose: "#525c66", eye: "#b08d3c" },
  liver: { coat: "#6f3f26", nose: "#84503a", eye: "#d19a34" },
  lilac: { coat: "#ab958c", nose: "#a5837a", eye: "#d1ad4f" },
};

/** Red pigment by shade. d/d makes it a little lighter; brindle dogs have a browner base coat. */
export const RED_COLORS: Record<RedTone, { full: string; diluted: string; brindle: string; dilutedBrindle: string }> = {
  red: { full: "#d27a2e", diluted: "#d08d4f", brindle: "#bd7434", dilutedBrindle: "#bd8a5c" },
  medium: { full: "#d27a2e", diluted: "#d08d4f", brindle: "#b86d35", dilutedBrindle: "#c4915f" },
  dark: { full: "#d27a2e", diluted: "#d08d4f", brindle: "#b06c38", dilutedBrindle: "#b98d6a" },
  fawn: { full: "#dcb588", diluted: "#dfc3a0", brindle: "#cfa974", dilutedBrindle: "#cfb595" },
  cream: { full: "#f1e2c6", diluted: "#f1e2c6", brindle: "#f1e2c6", dilutedBrindle: "#f1e2c6" },
};

export const WHITE_COLOR = "#fffdf9";

export const LINE_COLOR = "#0d0b0a";
