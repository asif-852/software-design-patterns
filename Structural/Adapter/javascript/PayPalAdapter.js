"use strict";

/**
 * PayPalAdapter.js — The Adapter (PayPal)
 *
 * Wraps PayPalApi behind the PaymentProcessor interface.
 * Converts individual arguments → a single paymentDetails object
 * and delegates to PayPalApi.sendPayment().
 */

const PaymentProcessor = require("./PaymentProcessor");
const PayPalApi = require("./PayPalApi");

class PayPalAdapter extends PaymentProcessor {
  constructor() {
    super();
    // The Adaptee instance
    this.payPalApi = new PayPalApi();
  }

  /**
   * Adapts processPayment() to PayPalApi.sendPayment().
   * - Packages individual arguments into a paymentDetails object
   */
  processPayment(amount, currency, customerEmail) {
    console.log(`\n  [PayPalAdapter] Adapting processPayment() → sendPayment()`);
    console.log(`    Packaging args into paymentDetails object`);

    const paymentDetails = {
      total: amount,
      currencyCode: currency,
      recipientEmail: customerEmail,
    };

    return this.payPalApi.sendPayment(paymentDetails);
  }
}

module.exports = PayPalAdapter;
