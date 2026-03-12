/**
 * PaymentProcessor.ts — The Context
 *
 * Holds a reference to an IPaymentStrategy and delegates payment processing
 * to it. The processor doesn't know which concrete strategy it's using —
 * it just calls pay(amount) on whatever strategy is currently set.
 */

import { IPaymentStrategy } from "./IPaymentStrategy";

// The Context
export class PaymentProcessor {
  private strategy: IPaymentStrategy;

  constructor(strategy: IPaymentStrategy) {
    this.strategy = strategy;
  }

  /**
   * Swap the payment strategy at runtime.
   */
  public setStrategy(strategy: IPaymentStrategy): void {
    this.strategy = strategy;
  }

  /**
   * Process a checkout with the current strategy.
   */
  public checkout(amount: number): void {
    if (!this.strategy) {
      throw new Error("No payment strategy configured");
    }
    console.log(`  Processing payment of $${amount.toFixed(2)}...\n`);
    this.strategy.pay(amount);
  }
}
