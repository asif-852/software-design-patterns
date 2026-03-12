/**
 * PaymentStrategy.java — The Strategy Interface
 *
 * Defines the contract that all concrete payment strategies must implement.
 * Java's interface system enforces this at compile time.
 */

// The Strategy Interface
public interface PaymentStrategy {

    /**
     * Process a payment of the given amount.
     *
     * @param amount the payment amount in dollars
     */
    void pay(double amount);
}
