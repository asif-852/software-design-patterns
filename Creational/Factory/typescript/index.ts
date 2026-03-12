/**
 * index.ts — Factory Pattern Demo (TypeScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Factory pattern.
 *
 * ▸ TYPESCRIPT-SPECIFIC NOTES
 *   - TypeScript's interface system (INotification) provides compile-time
 *     enforcement of the product contract — unlike JS, missing send()
 *     is caught before runtime.
 *   - A NotificationType union type ("email" | "sms" | "push") enables
 *     IDE autocompletion and catches typos at compile time.
 *   - An alternative TS approach is to use a Record<string, new () => INotification>
 *     map instead of a switch, making the factory fully data-driven.
 *   - In production TS projects, frameworks like NestJS or tsyringe handle
 *     factory-like injection via decorators and DI containers.
 *
 * Run: npx tsx index.ts
 */

import { NotificationFactory } from "./NotificationFactory";

const factory = new NotificationFactory();

// ── 1. Send an Email Notification ──
console.log("=== 1. Email Notification ===\n");

const emailNotification = factory.createNotification("email");
emailNotification.send("alice@example.com", "Your order #1234 has been shipped!");

// ── 2. Send an SMS Notification ──
console.log("\n=== 2. SMS Notification ===\n");

const smsNotification = factory.createNotification("sms");
smsNotification.send("+1-555-0199", "Your verification code is 847293");

// ── 3. Send a Push Notification ──
console.log("\n=== 3. Push Notification ===\n");

const pushNotification = factory.createNotification("push");
pushNotification.send("device-token-abc-123", "You have 3 new messages");

// ── 4. Handle an unknown notification type (error case) ──
console.log("\n=== 4. Unknown Type (Error Handling) ===\n");

try {
  const unknown = factory.createNotification("pigeon");
  unknown.send("rooftop", "Coo coo!");
} catch (error) {
  console.log(`  ✗ Factory error: ${(error as Error).message}`);
}

// ── 5. Demonstrate polymorphism — loop over different types ──
console.log("\n=== 5. Polymorphic Dispatch ===\n");

const channels: string[] = ["email", "sms", "push"];
const recipients: string[] = ["bob@company.io", "+44-20-7946-0958", "device-xyz-789"];

channels.forEach((channel: string, index: number) => {
  console.log(`--- ${channel.toUpperCase()} ---`);
  const notification = factory.createNotification(channel);
  notification.send(recipients[index], "System maintenance scheduled for tonight at 11 PM");
  console.log();
});
