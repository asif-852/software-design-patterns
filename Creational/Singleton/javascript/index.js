/**
 * index.js — Singleton Pattern Demo (JavaScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Singleton pattern.
 *
 * ▸ JAVASCRIPT-SPECIFIC NOTES
 *   - Uses ES2022 private static field (`static #instance`) to guard the
 *     singleton. This prevents external access to the stored instance.
 *   - JavaScript is single-threaded (event loop), so there are no
 *     thread-safety concerns during instance creation.
 *   - An alternative JS approach is to simply export a module-level object,
 *     since Node.js modules are cached after the first `require()`.
 *
 * Run: node index.js
 */

const Logger = require("./Logger");
const AppService = require("./app");

// ── 1. Get the Logger instance from the main scope ──
const mainLogger = Logger.getInstance();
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
const anotherReference = Logger.getInstance();
console.log("\n--- Singleton Verification ---");
console.log(
    `mainLogger === anotherReference? ${mainLogger === anotherReference}`
); // true

// ── 5. Inspect shared log history ──
console.log(`\nTotal log entries: ${mainLogger.getHistory().length}`);
console.log("All entries were written to the SAME Logger instance ✓");
