"use strict";

/**
 * StripeAdapter.js — The Adapter (Stripe)
 *
 * Wraps StripeApi behind the PaymentProcessor interface.
 * Converts dollars → cents and delegates to StripeApi.makeCharge().
 */

const PaymentProcessor = require("./PaymentProcessor");
const StripeApi = require("./StripeApi");

class StripeAdapter extends PaymentProcessor {
  constructor() {
    super();
    // The Adaptee instance
    this.stripeApi = new StripeApi();
  }

  /**
   * Adapts processPayment() to StripeApi.makeCharge().
   * - Converts amount from dollars to cents
   * - Converts currency to lowercase (Stripe convention)
   */
  processPayment(amount, currency, customerEmail) {
    console.log(`\n  [StripeAdapter] Adapting processPayment() → makeCharge()`);
    console.log(`    Converting: $${amount} → ${Math.round(amount * 100)} cents`);

    const amountInCents = Math.round(amount * 100);
    const currencyCode = currency.toLowerCase();

    return this.stripeApi.makeCharge(amountInCents, currencyCode, customerEmail);
  }
}

module.exports = StripeAdapter;
