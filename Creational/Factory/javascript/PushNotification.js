"use strict";

/**
 * PushNotification.js — Concrete Product (JavaScript)
 *
 * Implements the Notification interface for the push notification channel.
 * Simulates sending a push alert to a mobile device.
 */

const Notification = require("./Notification");

// The Concrete Product — Push Notification channel
class PushNotification extends Notification {
  /**
   * Simulate sending a push notification.
   * In production, this would integrate with a service like
   * Firebase Cloud Messaging (FCM), Apple Push Notification Service (APNs),
   * or OneSignal.
   */
  send(recipient, message) {
    console.log(`  🔔 PUSH NOTIFICATION`);
    console.log(`  Device:   ${recipient}`);
    console.log(`  Title:    New Notification`);
    console.log(`  Body:     ${message}`);
    console.log(`  Payload:  { "alert": true, "badge": 1 }`);
    console.log(`  Via:      Firebase Cloud Messaging (FCM)`);
    console.log(`  Status:   ✓ Push notification delivered successfully`);
  }
}

module.exports = PushNotification;
