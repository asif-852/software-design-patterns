"use strict";

/**
 * SmsNotification.js — Concrete Product (JavaScript)
 *
 * Implements the Notification interface for the SMS channel.
 * Simulates sending a text message via a mobile gateway.
 */

const Notification = require("./Notification");

// The Concrete Product — SMS channel
class SmsNotification extends Notification {
  /**
   * Simulate sending an SMS notification.
   * In production, this would integrate with a service like
   * Twilio, Vonage (Nexmo), or AWS SNS.
   */
  send(recipient, message) {
    const truncated =
      message.length > 160 ? message.substring(0, 157) + "..." : message;

    console.log(`  📱 SMS NOTIFICATION`);
    console.log(`  To:       ${recipient}`);
    console.log(`  Message:  ${truncated}`);
    console.log(`  Chars:    ${message.length}/160`);
    console.log(`  Via:      SMS Gateway (Twilio)`);
    console.log(`  Status:   ✓ SMS delivered successfully`);
  }
}

module.exports = SmsNotification;
