/**
 * NotificationFactory.java — The Factory (Java)
 *
 * Central factory that maps notification type strings to concrete classes.
 * Client code calls createNotification(type) and receives a ready-to-use
 * Notification instance without knowing which concrete class was instantiated.
 */

// The Factory — maps type strings to Concrete Products
public class NotificationFactory {

    /**
     * Create a notification instance for the given channel type.
     *
     * @param type One of "email", "sms", or "push".
     * @return A concrete Notification instance.
     * @throws IllegalArgumentException if the type is not recognized.
     */
    public Notification createNotification(String type) {
        switch (type.toLowerCase()) {
            case "email":
                return new EmailNotification();
            case "sms":
                return new SmsNotification();
            case "push":
                return new PushNotification();
            default:
                throw new IllegalArgumentException(
                    "Unknown notification type: \"" + type + "\". " +
                    "Supported types: email, sms, push"
                );
        }
    }
}
