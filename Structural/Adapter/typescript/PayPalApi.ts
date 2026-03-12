/**
 * PayPalApi.ts — The Adaptee (PayPal)
 *
 * Simulates a third-party PayPal payment API with its own
 * method signature that is incompatible with IPaymentProcessor.
 * Key difference: takes a single payment details object instead
 * of individual arguments.
 */

// PayPal's proprietary payment details structure
export interface PayPalPaymentDetails {
  total: number;
  currencyCode: string;
  recipientEmail: string;
}

export class PayPalApi {
  /**
   * Send a payment via PayPal.
   * @param paymentDetails - PayPal-specific payment object
   * @returns PayPal payment confirmation
   */
  sendPayment(paymentDetails: PayPalPaymentDetails): string {
    console.log(`  [PayPalApi] sendPayment() called`);
    console.log(`    → total          : ${paymentDetails.total}`);
    console.log(`    → currencyCode   : ${paymentDetails.currencyCode}`);
    console.log(`    → recipientEmail : ${paymentDetails.recipientEmail}`);
    return `PayPal payment successful: ${paymentDetails.total} ${paymentDetails.currencyCode} → ${paymentDetails.recipientEmail}`;
  }
}
