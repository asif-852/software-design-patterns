/**
 * IPaymentStrategy.ts — The Strategy Interface
 *
 * Defines the contract that all concrete payment strategies must implement.
 * TypeScript's interface provides compile-time enforcement of this contract.
 */

// The Strategy Interface
export interface IPaymentStrategy {
  /**
   * Process a payment of the given amount.
   * @param amount - The payment amount in dollars.
   */
  pay(amount: number): void;
}
