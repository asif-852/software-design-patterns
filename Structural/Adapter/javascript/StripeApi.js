"use strict";

/**
 * StripeApi.js — The Adaptee (Stripe)
 *
 * Simulates a third-party Stripe payment API with its own
 * method signature that is incompatible with PaymentProcessor.
 * Key difference: amount is expected in CENTS (integer), not dollars.
 */

class StripeApi {
  /**
   * Charge a customer via Stripe.
   * @param {number} amountInCents - Amount in cents (e.g., 4999 for $49.99)
   * @param {string} currencyCode  - ISO currency code (e.g., "usd")
   * @param {string} receiptEmail  - Email for sending the receipt
   * @returns {string} Stripe charge confirmation
   */
  makeCharge(amountInCents, currencyCode, receiptEmail) {
    console.log(`  [StripeApi] makeCharge() called`);
    console.log(`    → amountInCents : ${amountInCents}`);
    console.log(`    → currencyCode  : ${currencyCode}`);
    console.log(`    → receiptEmail  : ${receiptEmail}`);
    return `Stripe charge successful: ${amountInCents} ${currencyCode} → ${receiptEmail}`;
  }
}

module.exports = StripeApi;
