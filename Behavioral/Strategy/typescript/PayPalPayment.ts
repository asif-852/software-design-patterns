/**
 * PayPalPayment.ts — Concrete Strategy
 *
 * Implements IPaymentStrategy for PayPal payments.
 * Simulates email-based authentication and a 3.4% + $0.30 transaction fee.
 */

import { IPaymentStrategy } from "./IPaymentStrategy";

// Concrete Strategy: PayPal Payment
export class PayPalPayment implements IPaymentStrategy {
  private email: string;

  constructor(email: string) {
    this.email = email;
  }

  public pay(amount: number): void {
    const fee: number = amount * 0.034 + 0.30;
    const total: number = amount + fee;

    console.log(`  🅿️  PayPal Payment`);
    console.log(`     Account:       ${this.email}`);
    console.log(`     Subtotal:      $${amount.toFixed(2)}`);
    console.log(`     Fee (3.4%+$0.30): $${fee.toFixed(2)}`);
    console.log(`     Total charged: $${total.toFixed(2)}`);
    console.log(`     Status:        ✔ Confirmed by PayPal API`);
  }
}
