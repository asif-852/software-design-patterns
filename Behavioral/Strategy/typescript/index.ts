/**
 * index.ts — Strategy Pattern Demo (TypeScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Strategy pattern.
 *
 * ▸ TYPESCRIPT-SPECIFIC NOTES
 *   - The IPaymentStrategy interface provides compile-time enforcement —
 *     any class missing pay() will fail to compile, unlike JS where
 *     the error is only caught at runtime.
 *   - TypeScript's type system allows the Context (PaymentProcessor) to
 *     be typed against the interface, ensuring only valid strategies
 *     can be injected.
 *   - An alternative TS approach is to define the strategy as a function
 *     type: `type PayFn = (amount: number) => void`, which is more
 *     concise for simple, stateless strategies.
 *   - In production TS projects, frameworks like NestJS or tsyringe
 *     handle strategy injection via decorators and DI containers.
 *
 * Run: npx tsx index.ts
 */

import { CreditCardPayment } from "./CreditCardPayment";
import { PayPalPayment } from "./PayPalPayment";
import { CryptoPayment } from "./CryptoPayment";
import { PaymentProcessor } from "./PaymentProcessor";
import { IPaymentStrategy } from "./IPaymentStrategy";

// ── 1. Pay with Credit Card ──
console.log("=== 1. Credit Card Payment ===\n");

const cardStrategy: IPaymentStrategy = new CreditCardPayment("4111-1111-1111-1234", "Alice Johnson");
const processor: PaymentProcessor = new PaymentProcessor(cardStrategy);
processor.checkout(99.99);

// ── 2. Pay with PayPal ──
console.log("\n=== 2. PayPal Payment ===\n");

const paypalStrategy: IPaymentStrategy = new PayPalPayment("alice@example.com");
processor.setStrategy(paypalStrategy);
processor.checkout(49.95);

// ── 3. Pay with Cryptocurrency ──
console.log("\n=== 3. Cryptocurrency Payment ===\n");

const cryptoStrategy: IPaymentStrategy = new CryptoPayment("0x7a2F3cD19bE48A92d4e1f");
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

const strategies: IPaymentStrategy[] = [
  new CreditCardPayment("4222-2222-2222-9999", "Charlie Brown"),
  new PayPalPayment("charlie@shop.com"),
  new CryptoPayment("0xaBcDeF1234567890abcD"),
];

const labels: string[] = ["Credit Card", "PayPal", "Crypto"];

strategies.forEach((strategy: IPaymentStrategy, index: number) => {
  console.log(`--- ${labels[index]} ---`);
  processor.setStrategy(strategy);
  processor.checkout(75.00);
  console.log();
});
