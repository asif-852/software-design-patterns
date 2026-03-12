/**
 * CreditCardPayment.ts — Concrete Strategy
 *
 * Implements IPaymentStrategy for credit card payments.
 * Simulates card number masking, a 2.9% processing fee, and bank authorization.
 */

import { IPaymentStrategy } from "./IPaymentStrategy";

// Concrete Strategy: Credit Card Payment
export class CreditCardPayment implements IPaymentStrategy {
  private cardNumber: string;
  private cardHolder: string;

  constructor(cardNumber: string, cardHolder: string) {
    this.cardNumber = cardNumber;
    this.cardHolder = cardHolder;
  }

  public pay(amount: number): void {
    const maskedCard: string = "****-****-****-" + this.cardNumber.slice(-4);
    const fee: number = amount * 0.029;
    const total: number = amount + fee;

    console.log(`  💳 Credit Card Payment`);
    console.log(`     Card:          ${maskedCard}`);
    console.log(`     Cardholder:    ${this.cardHolder}`);
    console.log(`     Subtotal:      $${amount.toFixed(2)}`);
    console.log(`     Fee (2.9%):    $${fee.toFixed(2)}`);
    console.log(`     Total charged: $${total.toFixed(2)}`);
    console.log(`     Status:        ✔ Authorized by issuing bank`);
  }
}
