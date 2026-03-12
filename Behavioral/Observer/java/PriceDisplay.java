/**
 * PriceDisplay.java — Concrete Observer: Live Price Dashboard
 *
 * Simulates a real-time ticker display that logs every price
 * update it receives from the StockMarket subject.
 */

// Concrete Observer — Live Dashboard
public class PriceDisplay implements EventObserver {

    private final String displayName;

    public PriceDisplay(String displayName) {
        this.displayName = displayName;
    }

    /** The Observer callback — logs the updated stock price. */
    @Override
    public void update(String stockSymbol, double price) {
        System.out.printf("  [%s] %s: $%.2f%n", displayName, stockSymbol, price);
    }
}
