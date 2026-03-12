/**
 * index.ts — Singleton Pattern Demo (TypeScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Singleton pattern.
 *
 * ▸ TYPESCRIPT-SPECIFIC NOTES
 *   - TypeScript's `private` constructor is enforced at compile time, making
 *     the Singleton pattern more robust than in plain JavaScript.
 *   - The type system lets us define `LogEntry` and `LogLevel` types for
 *     safer, self-documenting logging APIs.
 *   - Like JS, TypeScript (Node.js runtime) is single-threaded, so no
 *     thread-safety concerns during instance creation.
 *
 * Run: npx tsx index.ts
 */

import Logger from "./Logger";
import AppService from "./app";

// ── 1. Get the Logger instance from the main scope ──
const mainLogger: Logger = Logger.getInstance();
mainLogger.setLogLevel("DEBUG");
mainLogger.info("Application started.");

// ── 2. Create services that independently obtain the Logger ──
const authService = new AppService("AuthService");
const orderService = new AppService("OrderService");

// ── 3. Services use the logger — entries go to the SAME instance ──
authService.processRequest(101);
orderService.processRequest(202);
orderService.handleError("OUT_OF_STOCK");

// ── 4. Prove it's a true Singleton ──
const anotherReference: Logger = Logger.getInstance();
console.log("\n--- Singleton Verification ---");
console.log(
    `mainLogger === anotherReference? ${mainLogger === anotherReference}`
); // true

// ── 5. Inspect shared log history ──
console.log(`\nTotal log entries: ${mainLogger.getHistory().length}`);
console.log("All entries were written to the SAME Logger instance ✓");
