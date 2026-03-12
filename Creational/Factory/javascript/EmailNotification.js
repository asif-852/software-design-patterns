"use strict";

/**
 * EmailNotification.js — Concrete Product (JavaScript)
 *
 * Implements the Notification interface for the email channel.
 * Simulates sending an email via SMTP with subject line and formatting.
 */

const Notification = require("./Notification");

// The Concrete Product — Email channel
class EmailNotification extends Notification {
  /**
   * Simulate sending an email notification.
   * In production, this would integrate with an SMTP service like
   * SendGrid, Mailgun, or AWS SES.
   */
  send(recipient, message) {
    console.log(`  📧 EMAIL NOTIFICATION`);
    console.log(`  To:      ${recipient}`);
    console.log(`  Subject: New Notification`);
    console.log(`  Body:    ${message}`);
    console.log(`  Via:     SMTP Gateway (smtp.example.com:587)`);
    console.log(`  Status:  ✓ Email delivered successfully`);
  }
}

module.exports = EmailNotification;
