"use strict";

/**
 * PaymentProcessor.js — The Target Interface
 *
 * Defines the standard payment processing interface that the
 * client code expects. Adapters must conform to this contract.
 */

class PaymentProcessor {
  /**
   * Process a payment through the gateway.
   * @param {number} amount   - Amount in dollars (e.g., 49.99)
   * @param {string} currency - ISO currency code (e.g., "USD")
   * @param {string} customerEmail - Customer's email for receipt
   * @returns {string} A confirmation message
   */
  processPayment(amount, currency, customerEmail) {
    throw new Error("processPayment() must be implemented by an adapter.");
  }
}

module.exports = PaymentProcessor;
