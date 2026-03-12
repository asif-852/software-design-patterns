/**
 * Notification.java — The Product Interface (Java)
 *
 * Defines the contract that all concrete notification channels must implement.
 * Client code depends on this interface, never on concrete classes directly.
 */

// The Product Interface
public interface Notification {

    /**
     * Send a notification to the given recipient.
     *
     * @param recipient The target (email address, phone number, device token).
     * @param message   The message body to deliver.
     */
    void send(String recipient, String message);
}
