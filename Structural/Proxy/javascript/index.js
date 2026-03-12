/**
 * index.js — Proxy Pattern Demo: Image Gallery with Lazy Loading
 * Entry point for the JavaScript implementation.
 * See README.md for the full pattern discussion.
 *
 * Language-Specific Notes:
 * - Uses CommonJS modules (require/module.exports) for broad Node.js compatibility.
 * - ES6 class syntax is used for the Subject, Real Subject, and Proxy.
 * - JavaScript has no formal interfaces; the base Image class throws on un-overridden display().
 * - No external dependencies are required.
 */

const { ImageProxy } = require("./imageProxy");

// --- Create an array of proxied images (no loading happens yet) ---
console.log("=== Creating image proxies (no loading yet) ===\n");

const gallery = [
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
