/**
 * SmsNotification.java — Concrete Product (Java)
 *
 * Implements the Notification interface for the SMS channel.
 * Simulates sending a text message via a mobile gateway.
 */

// The Concrete Product — SMS channel
public class SmsNotification implements Notification {

    /**
     * Simulate sending an SMS notification.
     * In production, this would integrate with a service like
     * Twilio, Vonage (Nexmo), or AWS SNS.
     */
    @Override
    public void send(String recipient, String message) {
        String truncated = message.length() > 160
                ? message.substring(0, 157) + "..."
                : message;

        System.out.println("  📱 SMS NOTIFICATION");
        System.out.println("  To:       " + recipient);
        System.out.println("  Message:  " + truncated);
        System.out.println("  Chars:    " + message.length() + "/160");
        System.out.println("  Via:      SMS Gateway (Twilio)");
        System.out.println("  Status:   ✓ SMS delivered successfully");
    }
}
