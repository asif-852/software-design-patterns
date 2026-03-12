/**
 * index.ts — Builder Pattern Demo (TypeScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Builder pattern.
 *
 * ▸ TYPESCRIPT-SPECIFIC NOTES
 *   - The `HttpMethod` type alias restricts methods to a union of valid
 *     HTTP verbs, catching typos at compile time rather than runtime.
 *   - All Product fields are `readonly`, so immutability is enforced by
 *     the compiler — no need for `Object.freeze()` (though we use it
 *     for headers to also cover runtime access).
 *   - The Builder returns `this` (not `HttpRequestBuilder`) to support
 *     potential subclass chaining.
 *   - Interfaces like `HttpRequestConfig` make the constructor contract
 *     explicit and self-documenting.
 *
 * Run: npx tsx index.ts
 */

import HttpRequestBuilder from "./HttpRequestBuilder";
import RequestDirector from "./RequestDirector";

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

// TypeScript compiler prevents `request1.url = ...` at compile time.
// At runtime, Object.freeze() silently blocks mutation:
(request1 as any).url = "https://hacked.com";

if (request1.url === "https://api.example.com/users") {
  console.log("Cannot modify HttpRequest after build() — immutability enforced ✓");
} else {
  console.log("Mutation succeeded (unexpected!)");
}
