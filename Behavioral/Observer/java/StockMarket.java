import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * StockMarket.java — The Subject (Observable)
 *
 * Maintains a list of observers and notifies them whenever a
 * stock price changes. Uses the EventObserver interface to
 * remain fully decoupled from concrete observer implementations.
 */

// The Subject
public class StockMarket {

    private final List<EventObserver> observers = new ArrayList<>();
    private final Map<String, Double> prices = new HashMap<>();

    /** Subscribe an observer to receive price update notifications. */
    public void subscribe(EventObserver observer) {
        observers.add(observer);
    }

    /** Unsubscribe an observer so it no longer receives notifications. */
    public void unsubscribe(EventObserver observer) {
        observers.remove(observer);
    }

    /** Notify all subscribed observers of a price change. */
    private void notifyObservers(String stockSymbol, double price) {
        for (EventObserver observer : observers) {
            observer.update(stockSymbol, price);
        }
    }

    /** Set a new price for a stock and broadcast the change. */
    public void setPrice(String stockSymbol, double price) {
        prices.put(stockSymbol, price);
        notifyObservers(stockSymbol, price);
    }
}
