// Entry: one reusable product-photo prompt formula (every photographic
// decision locked as a slot) plus one filled example. 107 words, under the
// 120-word limit and the 780-character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `FORMULA: "Studio e-commerce photo of one [PRODUCT] in [COLOR/MATERIAL], centered, filling 70% of a square frame, on [SURFACE], seamless [BACKGROUND] backdrop; lighting: [softbox left, fill right, rim light]; camera: [45° three-quarter angle], [85mm lens, f/8]; style: [clean premium catalog]; tack-sharp label, true color, soft shadow; no hands, props, text, reflections or clutter."
EXAMPLE: "Studio e-commerce photo of one earbud case in matte-black aluminum, centered, filling 70% of a square frame, on pale oak, seamless warm-white backdrop; lighting: softbox left, fill right, rim light; camera: 45° three-quarter angle, 85mm lens, f/8; style: clean premium catalog; tack-sharp logo, true color, soft shadow; no hands, props, text, reflections or clutter."`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
} catch {
  // Local runs may not be able to create /output; stdout still carries the entry.
}
console.log(entry);
