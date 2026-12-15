// The Product Photo Prompt Formula — make.fun entry.
// One reusable fill-in formula plus one filled example, under 120 words.
// Writes the entry text to /output/entry.txt (OUTPUT_DIR overrides for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula =
  "FORMULA: Studio e-commerce photo of [product+color/material], " +
  "[state/arrangement], [hero angle], [lens+aperture/focus], " +
  "[key+fill/rim light], on [background/surface], [one scale prop], [style], " +
  "label/logo exact/readable, true colors, sharp texture, clean " +
  "reflections, soft shadow, centered, 15% margins, square crop, " +
  "no hands/text/watermark/distortion.";

const example =
  "EXAMPLE: Matte-black wireless-earbuds case, lid open, buds beside it, " +
  "45° front three-quarter view, 85mm f/8 all-in-focus, large softbox " +
  "upper-left, white rim right, seamless warm-white backdrop on pale oak, " +
  "one green leaf for scale, premium minimal style, logo exact/readable, " +
  "true colors, sharp pebbled texture, clean reflections, soft shadow, " +
  "centered, 15% margins, square crop, no hands/text/watermark/distortion.";

const entry = formula + "\n" + example + "\n";

// Gate guards: 1-780 characters and under 120 words, or fail loudly.
const words = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 780 || words >= 120) {
  throw new Error(`entry out of spec: ${entry.length} chars, ${words} words`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars, ${entry.trim().split(/\s+/).length} words`);
