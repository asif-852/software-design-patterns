/**
 * TradeBot.java — Concrete Observer: Automated Trading Agent
 *
 * Executes automated buy/sell orders based on configured price
 * targets. Buys when the price drops below a target floor and
 * sells when it rises above a target ceiling.
 */

// Concrete Observer — Automated Trader
public class TradeBot implements EventObserver {

    private final String botName;
    private final double buyBelow;
    private final double sellAbove;

    public TradeBot(String botName, double buyBelow, double sellAbove) {
        this.botName = botName;
        this.buyBelow = buyBelow;
        this.sellAbove = sellAbove;
    }

    /** The Observer callback — evaluates price against trading rules. */
    @Override
    public void update(String stockSymbol, double price) {
        if (price < buyBelow) {
            System.out.printf(
                "  🤖 [%s] BUY order: %s at $%.2f (target below $%.2f)%n",
                botName, stockSymbol, price, buyBelow
            );
        } else if (price > sellAbove) {
            System.out.printf(
                "  🤖 [%s] SELL order: %s at $%.2f (target above $%.2f)%n",
                botName, stockSymbol, price, sellAbove
            );
        }
    }
}
