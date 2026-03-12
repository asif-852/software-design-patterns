/**
 * PriceAlert.java — Concrete Observer: Threshold Alert System
 *
 * Monitors stock prices and fires a warning when a price
 * crosses above the configured high threshold or below the
 * configured low threshold.
 */

// Concrete Observer — Threshold Alert
public class PriceAlert implements EventObserver {

    private final String alertName;
    private final double highThreshold;
    private final double lowThreshold;

    public PriceAlert(String alertName, double highThreshold, double lowThreshold) {
        this.alertName = alertName;
        this.highThreshold = highThreshold;
        this.lowThreshold = lowThreshold;
    }

    /** The Observer callback — checks price against thresholds. */
    @Override
    public void update(String stockSymbol, double price) {
        if (price >= highThreshold) {
            System.out.printf(
                "  ⚠ [%s] HIGH ALERT: %s reached $%.2f (threshold: $%.2f)%n",
                alertName, stockSymbol, price, highThreshold
            );
        } else if (price <= lowThreshold) {
            System.out.printf(
                "  ⚠ [%s] LOW ALERT: %s dropped to $%.2f (threshold: $%.2f)%n",
                alertName, stockSymbol, price, lowThreshold
            );
        }
    }
}
