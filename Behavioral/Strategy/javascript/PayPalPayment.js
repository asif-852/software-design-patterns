"use strict";

/**
 * PayPalPayment.js — Concrete Strategy
 *
 * Implements the PaymentStrategy interface for PayPal payments.
 * Simulates email-based authentication and a 3.4% + $0.30 transaction fee.
 */

const PaymentStrategy = require("./PaymentStrategy");

// Concrete Strategy: PayPal Payment
class PayPalPayment extends PaymentStrategy {
  /**
   * @param {string} email - The PayPal account email.
   */
  constructor(email) {
    super();
    this.email = email;
  }

  /** @override */
  pay(amount) {
    const fee = amount * 0.034 + 0.30;
    const total = amount + fee;

    console.log(`  🅿️  PayPal Payment`);
    console.log(`     Account:       ${this.email}`);
    console.log(`     Subtotal:      $${amount.toFixed(2)}`);
    console.log(`     Fee (3.4%+$0.30): $${fee.toFixed(2)}`);
    console.log(`     Total charged: $${total.toFixed(2)}`);
    console.log(`     Status:        ✔ Confirmed by PayPal API`);
  }
}

module.exports = PayPalPayment;
