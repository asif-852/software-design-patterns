/**
 * StripeAdapter.ts — The Adapter (Stripe)
 *
 * Wraps StripeApi behind the IPaymentProcessor interface.
 * Converts dollars → cents and delegates to StripeApi.makeCharge().
 */

import { IPaymentProcessor } from "./IPaymentProcessor";
import { StripeApi } from "./StripeApi";

export class StripeAdapter implements IPaymentProcessor {
  // The Adaptee instance
  private stripeApi: StripeApi;

  constructor() {
    this.stripeApi = new StripeApi();
  }

  /**
   * Adapts processPayment() to StripeApi.makeCharge().
   * - Converts amount from dollars to cents
   * - Converts currency to lowercase (Stripe convention)
   */
  processPayment(amount: number, currency: string, customerEmail: string): string {
    console.log(`\n  [StripeAdapter] Adapting processPayment() → makeCharge()`);
    console.log(`    Converting: $${amount} → ${Math.round(amount * 100)} cents`);

    const amountInCents: number = Math.round(amount * 100);
    const currencyCode: string = currency.toLowerCase();

    return this.stripeApi.makeCharge(amountInCents, currencyCode, customerEmail);
  }
}
