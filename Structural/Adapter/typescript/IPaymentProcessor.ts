/**
 * IPaymentProcessor.ts — The Target Interface
 *
 * Defines the standard payment processing interface that the
 * client code expects. Adapters must implement this contract.
 */

// The Target Interface
export interface IPaymentProcessor {
  /**
   * Process a payment through the gateway.
   * @param amount        - Amount in dollars (e.g., 49.99)
   * @param currency      - ISO currency code (e.g., "USD")
   * @param customerEmail - Customer's email for receipt
   * @returns A confirmation message
   */
  processPayment(amount: number, currency: string, customerEmail: string): string;
}
