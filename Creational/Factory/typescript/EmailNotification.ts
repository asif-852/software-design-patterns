/**
 * EmailNotification.ts — Concrete Product (TypeScript)
 *
 * Implements the INotification interface for the email channel.
 * Simulates sending an email via SMTP with subject line and formatting.
 */

import { INotification } from "./INotification";

// The Concrete Product — Email channel
export class EmailNotification implements INotification {
  /**
   * Simulate sending an email notification.
   * In production, this would integrate with an SMTP service like
   * SendGrid, Mailgun, or AWS SES.
   */
  send(recipient: string, message: string): void {
    console.log(`  📧 EMAIL NOTIFICATION`);
    console.log(`  To:      ${recipient}`);
    console.log(`  Subject: New Notification`);
    console.log(`  Body:    ${message}`);
    console.log(`  Via:     SMTP Gateway (smtp.example.com:587)`);
    console.log(`  Status:  ✓ Email delivered successfully`);
  }
}
