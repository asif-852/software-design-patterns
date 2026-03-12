/**
 * index.ts — Observer Pattern Demo (TypeScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Observer pattern.
 *
 * ▸ TYPESCRIPT-SPECIFIC NOTES
 *   - The EventObserver interface provides compile-time type safety,
 *     ensuring every observer implements update(symbol, price) before
 *     the code can run.
 *   - TypeScript's `readonly` modifier is used on observer fields to
 *     enforce immutability of configuration after construction.
 *   - The `implements` keyword makes the observer contract explicit in
 *     the class declaration, improving readability and IDE support.
 *   - In production TypeScript (Angular, NestJS), RxJS Observables and
 *     Subjects are the idiomatic Observer implementation, providing
 *     operators like map, filter, debounce, and error handling.
 *
 * Run: npx tsx index.ts
 */

import { StockMarket } from "./StockMarket";
import { PriceDisplay } from "./PriceDisplay";
import { PriceAlert } from "./PriceAlert";
import { TradeBot } from "./TradeBot";

// ── 1. Setup: Create Subject and Observers ──
console.log("=== 1. Setup: Subscribe Observers ===\n");

const market = new StockMarket();

const dashboard = new PriceDisplay("Main Dashboard");
const mobileApp = new PriceDisplay("Mobile App");
const alert = new PriceAlert("Portfolio Alert", 200.0, 100.0);
const bot = new TradeBot("AlphaBot", 105.0, 195.0);

market.subscribe(dashboard);
market.subscribe(mobileApp);
market.subscribe(alert);
market.subscribe(bot);

console.log("  Subscribed: Main Dashboard, Mobile App, Portfolio Alert, AlphaBot\n");

// ── 2. Price Updates — All Observers React ──
console.log("=== 2. Price Updates — All Observers React ===\n");

market.setPrice("AAPL", 150.0);
console.log();
market.setPrice("GOOGL", 175.0);

// ── 3. Threshold Alert Triggered ──
console.log("\n=== 3. Threshold Alert Triggered ===\n");

market.setPrice("AAPL", 210.0);
console.log();
market.setPrice("GOOGL", 95.0);

// ── 4. TradeBot Executes Orders ──
console.log("\n=== 4. TradeBot Executes Orders ===\n");

market.setPrice("AAPL", 98.0);
console.log();
market.setPrice("GOOGL", 198.0);

// ── 5. Dynamic Unsubscription ──
console.log("\n=== 5. Dynamic Unsubscription ===\n");
console.log("  Unsubscribing: Main Dashboard\n");

market.unsubscribe(dashboard);

market.setPrice("AAPL", 160.0);
console.log();
console.log("  ↑ Notice: Main Dashboard no longer appears in the output.\n");

// ── 6. Continued Operation ──
console.log("=== 6. Continued Operation ===\n");

market.setPrice("TSLA", 220.0);
console.log();
market.setPrice("TSLA", 90.0);
