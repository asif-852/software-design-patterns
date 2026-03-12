/**
 * PushNotification.ts — Concrete Product (TypeScript)
 *
 * Implements the INotification interface for the push notification channel.
 * Simulates sending a push alert to a mobile device.
 */

import { INotification } from "./INotification";

// The Concrete Product — Push Notification channel
export class PushNotification implements INotification {
  /**
   * Simulate sending a push notification.
   * In production, this would integrate with Firebase Cloud Messaging (FCM),
   * Apple Push Notification Service (APNs), or OneSignal.
   */
  send(recipient: string, message: string): void {
    console.log(`  🔔 PUSH NOTIFICATION`);
    console.log(`  Device:   ${recipient}`);
    console.log(`  Title:    New Notification`);
    console.log(`  Body:     ${message}`);
    console.log(`  Payload:  { "alert": true, "badge": 1 }`);
    console.log(`  Via:      Firebase Cloud Messaging (FCM)`);
    console.log(`  Status:   ✓ Push notification delivered successfully`);
  }
}
