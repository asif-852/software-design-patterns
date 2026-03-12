/**
 * PayPalAdapter.ts — The Adapter (PayPal)
 *
 * Wraps PayPalApi behind the IPaymentProcessor interface.
 * Converts individual arguments → a single PayPalPaymentDetails object
 * and delegates to PayPalApi.sendPayment().
 */

import { IPaymentProcessor } from "./IPaymentProcessor";
import { PayPalApi, PayPalPaymentDetails } from "./PayPalApi";

export class PayPalAdapter implements IPaymentProcessor {
  // The Adaptee instance
  private payPalApi: PayPalApi;

  constructor() {
    this.payPalApi = new PayPalApi();
  }

  /**
   * Adapts processPayment() to PayPalApi.sendPayment().
   * - Packages individual arguments into a PayPalPaymentDetails object
   */
  processPayment(amount: number, currency: string, customerEmail: string): string {
    console.log(`\n  [PayPalAdapter] Adapting processPayment() → sendPayment()`);
    console.log(`    Packaging args into PayPalPaymentDetails object`);

    const paymentDetails: PayPalPaymentDetails = {
      total: amount,
      currencyCode: currency,
      recipientEmail: customerEmail,
    };

    return this.payPalApi.sendPayment(paymentDetails);
  }
}
