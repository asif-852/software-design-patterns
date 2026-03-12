/**
 * SmsNotification.ts — Concrete Product (TypeScript)
 *
 * Implements the INotification interface for the SMS channel.
 * Simulates sending a text message via a mobile gateway.
 */

import { INotification } from "./INotification";

// The Concrete Product — SMS channel
export class SmsNotification implements INotification {
  /**
   * Simulate sending an SMS notification.
   * In production, this would integrate with a service like
   * Twilio, Vonage (Nexmo), or AWS SNS.
   */
  send(recipient: string, message: string): void {
    const truncated: string =
      message.length > 160 ? message.substring(0, 157) + "..." : message;

    console.log(`  📱 SMS NOTIFICATION`);
    console.log(`  To:       ${recipient}`);
    console.log(`  Message:  ${truncated}`);
    console.log(`  Chars:    ${message.length}/160`);
    console.log(`  Via:      SMS Gateway (Twilio)`);
    console.log(`  Status:   ✓ SMS delivered successfully`);
  }
}
