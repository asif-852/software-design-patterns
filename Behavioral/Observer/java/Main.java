/**
 * Main.java — Observer Pattern Demo (Java)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Observer pattern.
 *
 * ▸ JAVA-SPECIFIC NOTES
 *   - Java's interface system enforces the EventObserver contract at
 *     compile time — any class implementing it must provide update().
 *   - Note that java.util.Observer / java.util.Observable exist in the
 *     JDK but have been deprecated since Java 9 due to design flaws
 *     (Observable is a class, not an interface, preventing multiple
 *     inheritance). This hand-rolled implementation avoids those issues.
 *   - In modern Java, java.beans.PropertyChangeListener provides a
 *     built-in Observer mechanism for JavaBeans property changes.
 *   - In production Java, frameworks like Spring use
 *     ApplicationEventPublisher / @EventListener for decoupled
 *     event-driven communication between components.
 *   - The notify method is named notifyObservers() to avoid collision
 *     with Object.notify() which is a final method in Java.
 *
 * Run: javac *.java && java Main
 */

public class Main {
    public static void main(String[] args) {

        // ── 1. Setup: Create Subject and Observers ──
        System.out.println("=== 1. Setup: Subscribe Observers ===\n");

        StockMarket market = new StockMarket();

        PriceDisplay dashboard = new PriceDisplay("Main Dashboard");
        PriceDisplay mobileApp = new PriceDisplay("Mobile App");
        PriceAlert alert = new PriceAlert("Portfolio Alert", 200.0, 100.0);
        TradeBot bot = new TradeBot("AlphaBot", 105.0, 195.0);

        market.subscribe(dashboard);
        market.subscribe(mobileApp);
        market.subscribe(alert);
        market.subscribe(bot);

        System.out.println("  Subscribed: Main Dashboard, Mobile App, Portfolio Alert, AlphaBot\n");

        // ── 2. Price Updates — All Observers React ──
        System.out.println("=== 2. Price Updates — All Observers React ===\n");

        market.setPrice("AAPL", 150.0);
        System.out.println();
        market.setPrice("GOOGL", 175.0);

        // ── 3. Threshold Alert Triggered ──
        System.out.println("\n=== 3. Threshold Alert Triggered ===\n");

        market.setPrice("AAPL", 210.0);   // triggers HIGH alert
        System.out.println();
        market.setPrice("GOOGL", 95.0);   // triggers LOW alert

        // ── 4. TradeBot Executes Orders ──
        System.out.println("\n=== 4. TradeBot Executes Orders ===\n");

        market.setPrice("AAPL", 98.0);    // triggers BUY (below 105)
        System.out.println();
        market.setPrice("GOOGL", 198.0);  // triggers SELL (above 195)

        // ── 5. Dynamic Unsubscription ──
        System.out.println("\n=== 5. Dynamic Unsubscription ===\n");
        System.out.println("  Unsubscribing: Main Dashboard\n");

        market.unsubscribe(dashboard);

        market.setPrice("AAPL", 160.0);   // dashboard will NOT receive this
        System.out.println();
        System.out.println("  ↑ Notice: Main Dashboard no longer appears in the output.\n");

        // ── 6. Continued Operation ──
        System.out.println("=== 6. Continued Operation ===\n");

        market.setPrice("TSLA", 220.0);   // new stock, triggers HIGH alert + SELL
        System.out.println();
        market.setPrice("TSLA", 90.0);    // triggers LOW alert + BUY
    }
}
