"use strict";

/**
 * index.js — Adapter Pattern Demo (JavaScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Adapter pattern.
 *
 * ▸ JAVASCRIPT-SPECIFIC NOTES
 *   - JavaScript lacks interfaces, so PaymentProcessor is a base class
 *     that throws Errors in processPayment() to enforce the contract
 *     at runtime.
 *   - An alternative JS approach is to use duck typing — any object
 *     with a processPayment() method can serve as an adapter without
 *     formal inheritance. This is idiomatic for small codebases.
 *   - ES2015+ classes and extends are used here for clarity and to
 *     align with the pattern's OOP formulation across all four languages.
 *   - In production Node.js applications, adapters are typically
 *     injected via dependency injection (e.g., Awilix, InversifyJS)
 *     so the provider can be swapped via configuration.
 *
 * Run: node index.js
 */

const StripeAdapter = require("./StripeAdapter");
const PayPalAdapter = require("./PayPalAdapter");

// ── 1. Process Payment via Stripe Adapter ──
console.log("=== 1. Payment via Stripe Adapter ===");

const stripeProcessor = new StripeAdapter();
const stripeResult = stripeProcessor.processPayment(49.99, "USD", "alice@example.com");
console.log(`  Result: ${stripeResult}\n`);

// ── 2. Process Payment via PayPal Adapter ──
console.log("=== 2. Payment via PayPal Adapter ===");

const paypalProcessor = new PayPalAdapter();
const paypalResult = paypalProcessor.processPayment(29.95, "EUR", "bob@example.com");
console.log(`  Result: ${paypalResult}\n`);

// ── 3. Polymorphic Processing ──
console.log("=== 3. Polymorphic Processing (same interface, different providers) ===");

const processors = [
  { name: "Stripe", adapter: new StripeAdapter() },
  { name: "PayPal", adapter: new PayPalAdapter() },
];

const orders = [
  { amount: 120.0, currency: "USD", email: "charlie@example.com" },
  { amount: 75.5, currency: "GBP", email: "diana@example.com" },
];

processors.forEach(({ name, adapter }) => {
  orders.forEach((order) => {
    console.log(`\n--- ${name}: $${order.amount} ${order.currency} to ${order.email} ---`);
    const result = adapter.processPayment(order.amount, order.currency, order.email);
    console.log(`  Result: ${result}`);
  });
});

console.log();
