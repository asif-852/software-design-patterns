/**
 * INotification.ts — The Product Interface (TypeScript)
 *
 * Defines the contract that all concrete notification channels must implement.
 * Client code depends on this interface, never on concrete classes directly.
 */

// The Product Interface
export interface INotification {
  /**
   * Send a notification to the given recipient.
   * @param recipient — The target (email address, phone number, device token).
   * @param message   — The message body to deliver.
   */
  send(recipient: string, message: string): void;
}
