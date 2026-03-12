/**
 * Main.java — Singleton Pattern Demo (Java)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Singleton pattern.
 *
 * ▸ JAVA-SPECIFIC NOTES
 *   Java offers several ways to implement Singleton:
 *   1. Double-checked locking with volatile (used here) — lazy & thread-safe.
 *   2. Eager initialization — `private static final Logger INSTANCE = new Logger();`
 *   3. Enum-based Singleton — `enum Logger { INSTANCE; }` — simplest and
 *      inherently serialization-safe, recommended by Joshua Bloch.
 *   4. Bill Pugh / Inner static holder — uses a nested class for lazy loading.
 *
 * Run: javac *.java && java Main
 */

public class Main {
    public static void main(String[] args) {

        // ── 1. Get the Logger instance from the main scope ──
        Logger mainLogger = Logger.getInstance();
        mainLogger.setLogLevel("DEBUG");
        mainLogger.info("Application started.");

        // ── 2. Create services that independently obtain the Logger ──
        AppService authService = new AppService("AuthService");
        AppService orderService = new AppService("OrderService");

        // ── 3. Services use the logger — entries go to the SAME instance ──
        authService.processRequest(101);
        orderService.processRequest(202);
        orderService.handleError("OUT_OF_STOCK");

        // ── 4. Prove it's a true Singleton ──
        Logger anotherReference = Logger.getInstance();
        System.out.println("\n--- Singleton Verification ---");
        System.out.println(
            "mainLogger == anotherReference? " + (mainLogger == anotherReference)
        ); // true

        // ── 5. Inspect shared log history ──
        System.out.println("\nTotal log entries: " + mainLogger.getHistory().size());
        System.out.println("All entries were written to the SAME Logger instance ✓");
    }
}
