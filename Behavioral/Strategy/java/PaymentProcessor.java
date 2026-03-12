/**
 * PaymentProcessor.java — The Context
 *
 * Holds a reference to a PaymentStrategy and delegates payment processing
 * to it. The processor doesn't know which concrete strategy it's using —
 * it just calls pay(amount) on whatever strategy is currently set.
 */

// The Context
public class PaymentProcessor {

    private PaymentStrategy strategy;

    public PaymentProcessor(PaymentStrategy strategy) {
        this.strategy = strategy;
    }

    /**
     * Swap the payment strategy at runtime.
     *
     * @param strategy the new payment strategy
     */
    public void setStrategy(PaymentStrategy strategy) {
        this.strategy = strategy;
    }

    /**
     * Process a checkout with the current strategy.
     *
     * @param amount the payment amount in dollars
     */
    public void checkout(double amount) {
        if (strategy == null) {
            throw new IllegalStateException("No payment strategy configured");
        }
        System.out.printf("  Processing payment of $%.2f...%n%n", amount);
        strategy.pay(amount);
    }
}
