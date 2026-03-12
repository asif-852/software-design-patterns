"use strict";

/**
 * index.js — Builder Pattern Demo (JavaScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Builder pattern.
 *
 * ▸ JAVASCRIPT-SPECIFIC NOTES
 *   - Uses ES2022 private fields (`#field`) in the Builder to hide
 *     internal state, ensuring clients interact only through the
 *     fluent API — not by reaching into builder internals.
 *   - Object.freeze() is used on the Product to enforce immutability
 *     at runtime, since JS has no built-in `readonly` modifier.
 *   - An alternative JS approach is to use a plain options object
 *     with default values via destructuring, but this lacks the
 *     validation and discoverability of a Builder.
 *
 * Run: node index.js
 */

const HttpRequestBuilder = require("./HttpRequestBuilder");
const RequestDirector = require("./RequestDirector");

// ── 1. Build a request manually using the fluent Builder API ──
console.log("=== 1. Manual Builder Usage ===\n");

const request1 = new HttpRequestBuilder()
  .setUrl("https://api.example.com/users")
  .setMethod("POST")
  .addHeader("Content-Type", "application/json")
  .addHeader("X-Request-ID", "abc-123")
  .setBody(JSON.stringify({ name: "Alice", role: "admin" }))
  .setTimeout(5000)
  .setAuth("Bearer eyJhbGciOiJIUzI1NiIs...")
  .build();

console.log(request1.toString());

// ── 2. Build a minimal GET request (most fields use defaults) ──
console.log("\n=== 2. Minimal GET Request ===\n");

const request2 = new HttpRequestBuilder()
  .setUrl("https://api.example.com/health")
  .build();

console.log(request2.toString());

// ── 3. Use the Director for pre-configured request recipes ──
console.log("\n=== 3. Director — JSON API GET ===\n");

const director = new RequestDirector();

const jsonGet = director.buildJsonApiGet("https://api.example.com/products");
console.log(jsonGet.toString());

console.log("\n=== 4. Director — Form POST ===\n");

const formPost = director.buildFormPost(
  "https://api.example.com/login",
  "username=alice&password=secret"
);
console.log(formPost.toString());

console.log("\n=== 5. Director — Authenticated GET ===\n");

const authGet = director.buildAuthenticatedGet(
  "https://api.example.com/profile",
  "eyJhbGciOiJIUzI1NiIs..."
);
console.log(authGet.toString());

// ── 4. Demonstrate immutability of the Product ──
console.log("\n=== 6. Immutability Check ===\n");
try {
  request1.url = "https://hacked.com";
  console.log("Mutation succeeded (unexpected!)");
} catch (e) {
  console.log("Cannot modify HttpRequest after build() — immutability enforced ✓");
}
