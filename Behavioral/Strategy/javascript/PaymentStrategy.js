"use strict";

/**
 * PaymentStrategy.js — The Strategy Interface
 *
 * Defines the contract that all concrete payment strategies must follow.
 * In JavaScript, this is enforced at runtime by throwing an error from
 * the base class method.
 */

// The Strategy Interface
class PaymentStrategy {
  /**
   * Process a payment of the given amount.
   * @param {number} amount - The payment amount in dollars.
   */
  pay(amount) {
    throw new Error("pay() must be implemented by a concrete strategy");
  }
}

module.exports = PaymentStrategy;
