/**
 * Main.java — Factory Pattern Demo (Java)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Factory pattern.
 *
 * ▸ JAVA-SPECIFIC NOTES
 *   - Java's interface system enforces the product contract at compile
 *     time — any class implementing Notification must provide send().
 *   - The factory uses a switch statement, which is the most common
 *     Java idiom. An alternative is a Map<String, Supplier<Notification>>
 *     registry for a more data-driven approach (Java 8+).
 *   - In modern Java (17+), sealed interfaces and pattern matching
 *     (switch expressions with records) can make factories more concise.
 *   - In production Java, frameworks like Spring use @Bean factory
 *     methods and @Qualifier annotations, making explicit factories
 *     less common — but the underlying principle is the same.
 *
 * Run: javac *.java && java Main
 */

public class Main {
    public static void main(String[] args) {

        NotificationFactory factory = new NotificationFactory();

        // ── 1. Send an Email Notification ──
        System.out.println("=== 1. Email Notification ===\n");

        Notification emailNotification = factory.createNotification("email");
        emailNotification.send("alice@example.com", "Your order #1234 has been shipped!");

        // ── 2. Send an SMS Notification ──
        System.out.println("\n=== 2. SMS Notification ===\n");

        Notification smsNotification = factory.createNotification("sms");
        smsNotification.send("+1-555-0199", "Your verification code is 847293");

        // ── 3. Send a Push Notification ──
        System.out.println("\n=== 3. Push Notification ===\n");

        Notification pushNotification = factory.createNotification("push");
        pushNotification.send("device-token-abc-123", "You have 3 new messages");

        // ── 4. Handle an unknown notification type (error case) ──
        System.out.println("\n=== 4. Unknown Type (Error Handling) ===\n");

        try {
            Notification unknown = factory.createNotification("pigeon");
            unknown.send("rooftop", "Coo coo!");
        } catch (IllegalArgumentException error) {
            System.out.println("  ✗ Factory error: " + error.getMessage());
        }

        // ── 5. Demonstrate polymorphism — loop over different types ──
        System.out.println("\n=== 5. Polymorphic Dispatch ===\n");

        String[] channels = {"email", "sms", "push"};
        String[] recipients = {"bob@company.io", "+44-20-7946-0958", "device-xyz-789"};

        for (int i = 0; i < channels.length; i++) {
            System.out.println("--- " + channels[i].toUpperCase() + " ---");
            Notification notification = factory.createNotification(channels[i]);
            notification.send(recipients[i], "System maintenance scheduled for tonight at 11 PM");
            System.out.println();
        }
    }
}
