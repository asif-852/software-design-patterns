"use strict";

/**
 * index.js — Factory Pattern Demo (JavaScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Factory pattern.
 *
 * ▸ JAVASCRIPT-SPECIFIC NOTES
 *   - JavaScript lacks interfaces, so the base Notification class uses
 *     a thrown Error in send() to enforce the contract at runtime.
 *   - An alternative JS approach is to use a plain object map
 *     ({ email: EmailNotification, sms: SmsNotification }) instead of
 *     a switch statement in the factory — both are idiomatic.
 *   - ES2015+ classes are used here for clarity, but the Factory pattern
 *     works equally well with constructor functions or object literals.
 *   - In Node.js production code, you'd likely use dependency injection
 *     (e.g., Awilix, InversifyJS) rather than a hand-written factory.
 *
 * Run: node index.js
 */

const NotificationFactory = require("./NotificationFactory");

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
  console.log(`  ✗ Factory error: ${error.message}`);
}

// ── 5. Demonstrate polymorphism — loop over different types ──
console.log("\n=== 5. Polymorphic Dispatch ===\n");

const channels = ["email", "sms", "push"];
const recipients = ["bob@company.io", "+44-20-7946-0958", "device-xyz-789"];

channels.forEach((channel, index) => {
  console.log(`--- ${channel.toUpperCase()} ---`);
  const notification = factory.createNotification(channel);
  notification.send(recipients[index], "System maintenance scheduled for tonight at 11 PM");
  console.log();
});
