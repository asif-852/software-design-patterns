/**
 * PushNotification.java — Concrete Product (Java)
 *
 * Implements the Notification interface for the push notification channel.
 * Simulates sending a push alert to a mobile device.
 */

// The Concrete Product — Push Notification channel
public class PushNotification implements Notification {

    /**
     * Simulate sending a push notification.
     * In production, this would integrate with Firebase Cloud Messaging (FCM),
     * Apple Push Notification Service (APNs), or OneSignal.
     */
    @Override
    public void send(String recipient, String message) {
        System.out.println("  🔔 PUSH NOTIFICATION");
        System.out.println("  Device:   " + recipient);
        System.out.println("  Title:    New Notification");
        System.out.println("  Body:     " + message);
        System.out.println("  Payload:  { \"alert\": true, \"badge\": 1 }");
        System.out.println("  Via:      Firebase Cloud Messaging (FCM)");
        System.out.println("  Status:   ✓ Push notification delivered successfully");
    }
}
