"use strict";

/**
 * PaymentProcessor.js — The Context
 *
 * Holds a reference to a PaymentStrategy and delegates payment processing
 * to it. The processor doesn't know which concrete strategy it's using —
 * it just calls pay(amount) on whatever strategy is currently set.
 */

// The Context
class PaymentProcessor {
  /**
   * @param {import('./PaymentStrategy')} strategy - The initial payment strategy.
   */
  constructor(strategy) {
    this.strategy = strategy;
  }

  /**
   * Swap the payment strategy at runtime.
   * @param {import('./PaymentStrategy')} strategy - The new payment strategy.
   */
  setStrategy(strategy) {
    this.strategy = strategy;
  }

  /**
   * Process a checkout with the current strategy.
   * @param {number} amount - The payment amount in dollars.
   */
  checkout(amount) {
    if (!this.strategy) {
      throw new Error("No payment strategy configured");
    }
    console.log(`  Processing payment of $${amount.toFixed(2)}...\n`);
    this.strategy.pay(amount);
  }
}

module.exports = PaymentProcessor;
