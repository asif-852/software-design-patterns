"use strict";

/**
 * index.js — Observer Pattern Demo (JavaScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Observer pattern.
 *
 * ▸ JAVASCRIPT-SPECIFIC NOTES
 *   - JavaScript lacks interfaces, so EventObserver uses a thrown Error
 *     in update() to enforce the contract at runtime.
 *   - An alternative JS approach is Node's built-in EventEmitter, which
 *     provides a mature, battle-tested Observer implementation. The
 *     hand-rolled version here is for educational clarity.
 *   - In browser environments, the DOM's addEventListener/removeEventListener
 *     is itself an Observer pattern implementation.
 *   - ES2015+ classes are used here for clarity and to align with the
 *     pattern's OOP formulation across all four languages.
 *
 * Run: node index.js
 */

const StockMarket = require("./StockMarket");
const PriceDisplay = require("./PriceDisplay");
const PriceAlert = require("./PriceAlert");
const TradeBot = require("./TradeBot");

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

market.setPrice("AAPL", 210.0); // triggers HIGH alert
console.log();
market.setPrice("GOOGL", 95.0); // triggers LOW alert

// ── 4. TradeBot Executes Orders ──
console.log("\n=== 4. TradeBot Executes Orders ===\n");

market.setPrice("AAPL", 98.0); // triggers BUY (below 105)
console.log();
market.setPrice("GOOGL", 198.0); // triggers SELL (above 195)

// ── 5. Dynamic Unsubscription ──
console.log("\n=== 5. Dynamic Unsubscription ===\n");
console.log("  Unsubscribing: Main Dashboard\n");

market.unsubscribe(dashboard);

market.setPrice("AAPL", 160.0); // dashboard will NOT receive this
console.log();
console.log("  ↑ Notice: Main Dashboard no longer appears in the output.\n");

// ── 6. Continued Operation ──
console.log("=== 6. Continued Operation ===\n");

market.setPrice("TSLA", 220.0); // new stock, triggers HIGH alert + SELL
console.log();
market.setPrice("TSLA", 90.0); // triggers LOW alert + BUY
