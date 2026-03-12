/**
 * EmailNotification.java — Concrete Product (Java)
 *
 * Implements the Notification interface for the email channel.
 * Simulates sending an email via SMTP with subject line and formatting.
 */

// The Concrete Product — Email channel
public class EmailNotification implements Notification {

    /**
     * Simulate sending an email notification.
     * In production, this would integrate with an SMTP service like
     * SendGrid, Mailgun, or AWS SES (via Jakarta Mail / JavaMail API).
     */
    @Override
    public void send(String recipient, String message) {
        System.out.println("  📧 EMAIL NOTIFICATION");
        System.out.println("  To:      " + recipient);
        System.out.println("  Subject: New Notification");
        System.out.println("  Body:    " + message);
        System.out.println("  Via:     SMTP Gateway (smtp.example.com:587)");
        System.out.println("  Status:  ✓ Email delivered successfully");
    }
}
