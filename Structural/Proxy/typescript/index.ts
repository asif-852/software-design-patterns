/**
 * index.ts — Proxy Pattern Demo: Image Gallery with Lazy Loading
 * Entry point for the TypeScript implementation.
 * See README.md for the full pattern discussion.
 *
 * Language-Specific Notes:
 * - Uses ES module imports for type-safe module resolution.
 * - The Subject is defined as a TypeScript interface (not a class),
 *   leveraging structural typing for compile-time safety.
 * - The Proxy uses a union type (HighResolutionImage | null) to
 *   represent the unloaded state explicitly.
 * - No external dependencies are required (run with `npx tsx`).
 */

import { Image } from "./image";
import { ImageProxy } from "./imageProxy";

// --- Create an array of proxied images (no loading happens yet) ---
console.log("=== Creating image proxies (no loading yet) ===\n");

const gallery: Image[] = [
  new ImageProxy("sunset_4k.png"),
  new ImageProxy("mountain_panorama.png"),
  new ImageProxy("city_skyline_8k.png"),
];

console.log("Gallery created with 3 images. No disk I/O has occurred.\n");

// --- First display: triggers lazy loading ---
console.log("=== First display — triggers lazy loading ===\n");

for (const image of gallery) {
  image.display();
  console.log();
}

// --- Second display: uses cached images ---
console.log("=== Second display — uses cached images (no reload) ===\n");

for (const image of gallery) {
  image.display();
  console.log();
}
