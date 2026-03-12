"use strict";

/**
 * CreditCardPayment.js — Concrete Strategy
 *
 * Implements the PaymentStrategy interface for credit card payments.
 * Simulates card number masking, a 2.9% processing fee, and bank authorization.
 */

const PaymentStrategy = require("./PaymentStrategy");

// Concrete Strategy: Credit Card Payment
class CreditCardPayment extends PaymentStrategy {
  /**
   * @param {string} cardNumber - The credit card number (e.g., "4111-1111-1111-1234").
   * @param {string} cardHolder - The name on the card.
   */
  constructor(cardNumber, cardHolder) {
    super();
    this.cardNumber = cardNumber;
    this.cardHolder = cardHolder;
  }

  /** @override */
  pay(amount) {
    const maskedCard = "****-****-****-" + this.cardNumber.slice(-4);
    const fee = amount * 0.029;
    const total = amount + fee;

    console.log(`  💳 Credit Card Payment`);
    console.log(`     Card:          ${maskedCard}`);
    console.log(`     Cardholder:    ${this.cardHolder}`);
    console.log(`     Subtotal:      $${amount.toFixed(2)}`);
    console.log(`     Fee (2.9%):    $${fee.toFixed(2)}`);
    console.log(`     Total charged: $${total.toFixed(2)}`);
    console.log(`     Status:        ✔ Authorized by issuing bank`);
  }
}

module.exports = CreditCardPayment;
