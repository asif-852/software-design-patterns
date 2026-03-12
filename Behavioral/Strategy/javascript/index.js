"use strict";

/**
 * index.js — Strategy Pattern Demo (JavaScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Strategy pattern.
 *
 * ▸ JAVASCRIPT-SPECIFIC NOTES
 *   - JavaScript lacks interfaces, so the base PaymentStrategy class uses
 *     a thrown Error in pay() to enforce the contract at runtime.
 *   - An alternative JS approach is to skip classes entirely and pass
 *     plain functions as strategies (first-class functions), which is
 *     idiomatic for simple cases.
 *   - ES2015+ classes are used here for clarity and to align with the
 *     pattern's OOP formulation across all four languages.
 *   - In Node.js production code, strategy selection is often driven by
 *     config files or environment variables, with DI libraries
 *     (Awilix, InversifyJS) wiring everything together.
 *
 * Run: node index.js
 */

const CreditCardPayment = require("./CreditCardPayment");
const PayPalPayment = require("./PayPalPayment");
const CryptoPayment = require("./CryptoPayment");
const PaymentProcessor = require("./PaymentProcessor");

// ── 1. Pay with Credit Card ──
console.log("=== 1. Credit Card Payment ===\n");

const cardStrategy = new CreditCardPayment("4111-1111-1111-1234", "Alice Johnson");
const processor = new PaymentProcessor(cardStrategy);
processor.checkout(99.99);

// ── 2. Pay with PayPal ──
console.log("\n=== 2. PayPal Payment ===\n");

const paypalStrategy = new PayPalPayment("alice@example.com");
processor.setStrategy(paypalStrategy);
processor.checkout(49.95);

// ── 3. Pay with Cryptocurrency ──
console.log("\n=== 3. Cryptocurrency Payment ===\n");

const cryptoStrategy = new CryptoPayment("0x7a2F3cD19bE48A92d4e1f");
processor.setStrategy(cryptoStrategy);
processor.checkout(250.00);

// ── 4. Runtime Strategy Swap ──
console.log("\n=== 4. Runtime Strategy Swap ===\n");
console.log("  Customer changes payment method mid-checkout...\n");

processor.setStrategy(new CreditCardPayment("5500-0000-0000-5678", "Bob Smith"));
console.log("  → Switched to Credit Card:\n");
processor.checkout(150.00);

console.log();
processor.setStrategy(new PayPalPayment("bob@company.io"));
console.log("  → Switched to PayPal:\n");
processor.checkout(150.00);

// ── 5. Polymorphic Dispatch ──
console.log("\n=== 5. Polymorphic Dispatch ===\n");

const strategies = [
  new CreditCardPayment("4222-2222-2222-9999", "Charlie Brown"),
  new PayPalPayment("charlie@shop.com"),
  new CryptoPayment("0xaBcDeF1234567890abcD"),
];

const labels = ["Credit Card", "PayPal", "Crypto"];

strategies.forEach((strategy, index) => {
  console.log(`--- ${labels[index]} ---`);
  processor.setStrategy(strategy);
  processor.checkout(75.00);
  console.log();
});
