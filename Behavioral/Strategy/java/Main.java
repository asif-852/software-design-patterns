/**
 * Main.java — Strategy Pattern Demo (Java)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Strategy pattern.
 *
 * ▸ JAVA-SPECIFIC NOTES
 *   - Java's interface system enforces the strategy contract at compile
 *     time — any class implementing PaymentStrategy must provide pay().
 *   - The Context (PaymentProcessor) uses a private field with a setter,
 *     following standard Java encapsulation practices.
 *   - In modern Java (8+), simple strategies could be represented as
 *     lambda expressions or method references implementing a functional
 *     interface — e.g., (amount) -> { ... }.
 *   - In production Java, frameworks like Spring use @Qualifier and
 *     @Autowired for strategy injection, making explicit setStrategy()
 *     calls less common.
 *
 * Run: javac *.java && java Main
 */

public class Main {
    public static void main(String[] args) {

        // ── 1. Pay with Credit Card ──
        System.out.println("=== 1. Credit Card Payment ===\n");

        PaymentStrategy cardStrategy = new CreditCardPayment("4111-1111-1111-1234", "Alice Johnson");
        PaymentProcessor processor = new PaymentProcessor(cardStrategy);
        processor.checkout(99.99);

        // ── 2. Pay with PayPal ──
        System.out.println("\n=== 2. PayPal Payment ===\n");

        PaymentStrategy paypalStrategy = new PayPalPayment("alice@example.com");
        processor.setStrategy(paypalStrategy);
        processor.checkout(49.95);

        // ── 3. Pay with Cryptocurrency ──
        System.out.println("\n=== 3. Cryptocurrency Payment ===\n");

        PaymentStrategy cryptoStrategy = new CryptoPayment("0x7a2F3cD19bE48A92d4e1f");
        processor.setStrategy(cryptoStrategy);
        processor.checkout(250.00);

        // ── 4. Runtime Strategy Swap ──
        System.out.println("\n=== 4. Runtime Strategy Swap ===\n");
        System.out.println("  Customer changes payment method mid-checkout...\n");

        processor.setStrategy(new CreditCardPayment("5500-0000-0000-5678", "Bob Smith"));
        System.out.println("  → Switched to Credit Card:\n");
        processor.checkout(150.00);

        System.out.println();
        processor.setStrategy(new PayPalPayment("bob@company.io"));
        System.out.println("  → Switched to PayPal:\n");
        processor.checkout(150.00);

        // ── 5. Polymorphic Dispatch ──
        System.out.println("\n=== 5. Polymorphic Dispatch ===\n");

        PaymentStrategy[] strategies = {
            new CreditCardPayment("4222-2222-2222-9999", "Charlie Brown"),
            new PayPalPayment("charlie@shop.com"),
            new CryptoPayment("0xaBcDeF1234567890abcD"),
        };

        String[] labels = {"Credit Card", "PayPal", "Crypto"};

        for (int i = 0; i < strategies.length; i++) {
            System.out.println("--- " + labels[i] + " ---");
            processor.setStrategy(strategies[i]);
            processor.checkout(75.00);
            System.out.println();
        }
    }
}
