/**
 * Main.java — Adapter Pattern Demo (Java)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Adapter pattern.
 *
 * ▸ JAVA-SPECIFIC NOTES
 *   - Java's interface keyword provides compile-time enforcement of the
 *     PaymentProcessor contract. Any adapter that doesn't implement
 *     processPayment() will cause a compilation error.
 *   - PayPalApi uses Map<String, String> to represent the payment details
 *     object. In production Java, a dedicated POJO or record (Java 16+)
 *     would be more type-safe.
 *   - In production Java projects (e.g., Spring Boot with spring-payment),
 *     adapters are typically registered as @Service/@Component beans and
 *     injected via @Qualifier or a factory pattern keyed by provider enum.
 *   - Java's strict OOP model makes the Adapter pattern particularly
 *     natural — interfaces, concrete classes, and delegation are
 *     first-class language constructs.
 *
 * Compile & Run: javac *.java && java Main
 */

public class Main {

    public static void main(String[] args) {

        // ── 1. Process Payment via Stripe Adapter ──
        System.out.println("=== 1. Payment via Stripe Adapter ===");

        PaymentProcessor stripeProcessor = new StripeAdapter();
        String stripeResult = stripeProcessor.processPayment(49.99, "USD", "alice@example.com");
        System.out.println("  Result: " + stripeResult);
        System.out.println();

        // ── 2. Process Payment via PayPal Adapter ──
        System.out.println("=== 2. Payment via PayPal Adapter ===");

        PaymentProcessor paypalProcessor = new PayPalAdapter();
        String paypalResult = paypalProcessor.processPayment(29.95, "EUR", "bob@example.com");
        System.out.println("  Result: " + paypalResult);
        System.out.println();

        // ── 3. Polymorphic Processing ──
        System.out.println("=== 3. Polymorphic Processing (same interface, different providers) ===");

        String[][] processorList = {
            {"Stripe"},
            {"PayPal"},
        };
        PaymentProcessor[] adapters = {
            new StripeAdapter(),
            new PayPalAdapter(),
        };

        double[][] orders = {
            {120.00},
            {75.50},
        };
        String[][] orderDetails = {
            {"USD", "charlie@example.com"},
            {"GBP", "diana@example.com"},
        };

        for (int p = 0; p < adapters.length; p++) {
            for (int o = 0; o < orders.length; o++) {
                System.out.println();
                System.out.println("--- " + processorList[p][0] + ": $" + orders[o][0]
                        + " " + orderDetails[o][0] + " to " + orderDetails[o][1] + " ---");
                String result = adapters[p].processPayment(
                        orders[o][0], orderDetails[o][0], orderDetails[o][1]);
                System.out.println("  Result: " + result);
            }
        }

        System.out.println();
    }
}
