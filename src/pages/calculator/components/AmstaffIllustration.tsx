import { useId } from "react";

import { Box } from "@mantine/core";

import { BRINDLE_TEXTURES } from "../brindleTextures";
import { usualShade } from "../coats";
import { LINE_COLOR, PIGMENT_COLORS, RED_COLORS, WHITE_COLOR } from "../illustrationColors";
import { SHAPES } from "../illustrationShapes";
import type { IllustrationProps } from "../types";

const CANVAS = { width: 878, height: 504 };

/** An AmStaff made of separate layers, so any combination of genes can be shown. */
export function AmstaffIllustration({ coat, label, faded }: IllustrationProps) {
  const id = useId().replace(/:/g, "");
  const { pigment, pattern, mask, white } = coat;
  const dark = PIGMENT_COLORS[pigment];
  const dilute = pigment === "blue" || pigment === "lilac";
  const tone = coat.tone ?? usualShade(coat);
  const reds = RED_COLORS[tone];
  const red = pattern === "brindle"
    ? (dilute ? reds.dilutedBrindle : reds.brindle)
    : (dilute ? reds.diluted : reds.full);
  const coatPaths = white === "piebald"
    ? [...SHAPES.piebald[(coat.layout ?? 0) % SHAPES.piebald.length], SHAPES.piebaldTail]
    : [SHAPES.coat];
  const hasTan = pattern === "tan" || pattern === "tanBrindle";

  const hasStripes = pattern === "brindle" || pattern === "tanBrindle";
  const stripes = <rect {...CANVAS} fill={dark.coat} mask={`url(#${id}-stripes)`} />;
  const pigmented = (
    <>
      <rect {...CANVAS} fill={pattern === "solid" || hasTan ? dark.coat : red} />
      {pattern === "brindle" && stripes}
      {hasTan && SHAPES.tan.map(d => <path key={d} d={d} fill={red} />)}
      {pattern === "tanBrindle" && <g clipPath={`url(#${id}-tan)`}>{stripes}</g>}
      {/* A red or fawn coat shows through the mask a little, so it is a dark brown and not pure black */}
      {mask && white === "little" && (
        <ellipse cx={76} cy={160} rx={72} ry={56} fill={`url(#${id}-mask)`}
          opacity={pattern === "sable" ? 0.84 : 1} />
      )}
      {/* With a white muzzle, the mask is left only at the corner of the lip, and as a light shade around the eye */}
      {mask && white !== "little" && (
        <>
          <ellipse cx={127} cy={181} rx={27} ry={17} transform="rotate(20 127 181)" fill={`url(#${id}-lip)`} />
          <ellipse cx={102} cy={131} rx={15} ry={10.5} fill={`url(#${id}-mask)`} opacity={0.35} />
        </>
      )}
    </>
  );

  return (
    <Box component="svg" viewBox="42 14 800 468" data-dog
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      sx={theme => ({
        display: "block",
        width: "100%",
        height: "auto",
        // The faded dog is black, so in dark mode it is turned white to stay visible
        ...(faded && (theme.colorScheme === "dark" ? { opacity: 0.25, filter: "invert(1)" } : { opacity: 0.18 })),
      })}>
      <defs>
        <clipPath id={`${id}-body`}><path d={SHAPES.body} /></clipPath>
        {hasStripes && <mask id={`${id}-stripes`}><image href={BRINDLE_TEXTURES[tone]} {...CANVAS} /></mask>}
        {hasTan && <clipPath id={`${id}-tan`}>{SHAPES.tan.map(d => <path key={d} d={d} />)}</clipPath>}
        {white !== "little" && (
          <clipPath id={`${id}-coat`}>{coatPaths.map(d => <path key={d} d={d} clipRule="evenodd" />)}</clipPath>
        )}
        <radialGradient id={`${id}-mask`}>
          <stop offset={0.6} stopColor={dark.coat} />
          <stop offset={1} stopColor={dark.coat} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-lip`}>
          <stop offset={0.3} stopColor={dark.coat} stopOpacity={0.88} />
          <stop offset={1} stopColor={dark.coat} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* A gray edge keeps dark dogs visible in dark mode */}
      <path d={SHAPES.body} fill="none" stroke="#999" strokeWidth={2.5} />
      <g clipPath={`url(#${id}-body)`}>
        {white === "little" ? (
          <>
            {pigmented}
            {SHAPES.whiteLittle.map(d => <path key={d} d={d} fill={WHITE_COLOR} />)}
          </>
        ) : (
          <>
            <rect {...CANVAS} fill={WHITE_COLOR} />
            <g clipPath={`url(#${id}-coat)`}>{pigmented}</g>
            {white === "some" && <path d={SHAPES.whiteBelly} fill={WHITE_COLOR} />}
            <path d={SHAPES.whiteTailTip} fill={WHITE_COLOR} />
          </>
        )}
      </g>
      <path d={SHAPES.lines} fill={LINE_COLOR} fillRule="evenodd" />
      {white === "some" && <path d={SHAPES.markingLines} fill={LINE_COLOR} fillRule="evenodd" />}
      {SHAPES.skin.map(d => <path key={d} d={d} fill={dark.nose} stroke={LINE_COLOR} strokeWidth={0.8} />)}
      <path d={SHAPES.nose} fill={dark.nose} fillRule="evenodd" />
      <circle cx={101} cy={131} r={2.3} fill={dark.eye} />
    </Box>
  );
}
