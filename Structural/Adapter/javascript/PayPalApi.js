"use strict";

/**
 * PayPalApi.js — The Adaptee (PayPal)
 *
 * Simulates a third-party PayPal payment API with its own
 * method signature that is incompatible with PaymentProcessor.
 * Key difference: takes a single payment details object instead
 * of individual arguments.
 */

class PayPalApi {
  /**
   * Send a payment via PayPal.
   * @param {{ total: number, currencyCode: string, recipientEmail: string }} paymentDetails
   * @returns {string} PayPal payment confirmation
   */
  sendPayment(paymentDetails) {
    console.log(`  [PayPalApi] sendPayment() called`);
    console.log(`    → total          : ${paymentDetails.total}`);
    console.log(`    → currencyCode   : ${paymentDetails.currencyCode}`);
    console.log(`    → recipientEmail : ${paymentDetails.recipientEmail}`);
    return `PayPal payment successful: ${paymentDetails.total} ${paymentDetails.currencyCode} → ${paymentDetails.recipientEmail}`;
  }
}

module.exports = PayPalApi;
