/**
 * StripeApi.ts — The Adaptee (Stripe)
 *
 * Simulates a third-party Stripe payment API with its own
 * method signature that is incompatible with IPaymentProcessor.
 * Key difference: amount is expected in CENTS (integer), not dollars.
 */

export class StripeApi {
  /**
   * Charge a customer via Stripe.
   * @param amountInCents - Amount in cents (e.g., 4999 for $49.99)
   * @param currencyCode  - ISO currency code (e.g., "usd")
   * @param receiptEmail  - Email for sending the receipt
   * @returns Stripe charge confirmation
   */
  makeCharge(amountInCents: number, currencyCode: string, receiptEmail: string): string {
    console.log(`  [StripeApi] makeCharge() called`);
    console.log(`    → amountInCents : ${amountInCents}`);
    console.log(`    → currencyCode  : ${currencyCode}`);
    console.log(`    → receiptEmail  : ${receiptEmail}`);
    return `Stripe charge successful: ${amountInCents} ${currencyCode} → ${receiptEmail}`;
  }
}
