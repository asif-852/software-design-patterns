/**
 * index.ts — Adapter Pattern Demo (TypeScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Adapter pattern.
 *
 * ▸ TYPESCRIPT-SPECIFIC NOTES
 *   - TypeScript provides compile-time interface enforcement via
 *     IPaymentProcessor. Any adapter that doesn't implement
 *     processPayment() will cause a compilation error.
 *   - The PayPalPaymentDetails interface explicitly types the adaptee's
 *     proprietary data structure, catching mismatches at compile time.
 *   - In production TypeScript projects, adapters are often registered
 *     in a DI container (e.g., tsyringe, InversifyJS) keyed by a
 *     provider enum, enabling runtime provider selection from config.
 *   - An alternative TS approach uses mapped/conditional types to
 *     auto-generate adapter interfaces from third-party type definitions.
 *
 * Run: npx tsx index.ts
 */

import { IPaymentProcessor } from "./IPaymentProcessor";
import { StripeAdapter } from "./StripeAdapter";
import { PayPalAdapter } from "./PayPalAdapter";

// ── 1. Process Payment via Stripe Adapter ──
console.log("=== 1. Payment via Stripe Adapter ===");

const stripeProcessor: IPaymentProcessor = new StripeAdapter();
const stripeResult: string = stripeProcessor.processPayment(49.99, "USD", "alice@example.com");
console.log(`  Result: ${stripeResult}\n`);

// ── 2. Process Payment via PayPal Adapter ──
console.log("=== 2. Payment via PayPal Adapter ===");

const paypalProcessor: IPaymentProcessor = new PayPalAdapter();
const paypalResult: string = paypalProcessor.processPayment(29.95, "EUR", "bob@example.com");
console.log(`  Result: ${paypalResult}\n`);

// ── 3. Polymorphic Processing ──
console.log("=== 3. Polymorphic Processing (same interface, different providers) ===");

interface ProcessorEntry {
  name: string;
  adapter: IPaymentProcessor;
}

interface Order {
  amount: number;
  currency: string;
  email: string;
}

const processors: ProcessorEntry[] = [
  { name: "Stripe", adapter: new StripeAdapter() },
  { name: "PayPal", adapter: new PayPalAdapter() },
];

const orders: Order[] = [
  { amount: 120.0, currency: "USD", email: "charlie@example.com" },
  { amount: 75.5, currency: "GBP", email: "diana@example.com" },
];

processors.forEach(({ name, adapter }: ProcessorEntry) => {
  orders.forEach((order: Order) => {
    console.log(`\n--- ${name}: $${order.amount} ${order.currency} to ${order.email} ---`);
    const result: string = adapter.processPayment(order.amount, order.currency, order.email);
    console.log(`  Result: ${result}`);
  });
});

console.log();
