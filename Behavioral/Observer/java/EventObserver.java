/**
 * EventObserver.java — The Observer Interface
 *
 * Defines the contract that all concrete observers must implement.
 * Java's interface system enforces this at compile time — any class
 * implementing EventObserver must provide an update() method.
 */

// The Observer Interface
public interface EventObserver {

    /**
     * Called by the Subject when a stock price changes.
     *
     * @param stockSymbol the ticker symbol (e.g., "AAPL").
     * @param price       the new price.
     */
    void update(String stockSymbol, double price);
}
