/**
 * PaymentProcessor.java — The Target Interface
 *
 * Defines the standard payment processing interface that the
 * client code expects. Adapters must implement this contract.
 */

// The Target Interface
public interface PaymentProcessor {

    /**
     * Process a payment through the gateway.
     *
     * @param amount        Amount in dollars (e.g., 49.99)
     * @param currency      ISO currency code (e.g., "USD")
     * @param customerEmail Customer's email for receipt
     * @return A confirmation message
     */
    String processPayment(double amount, String currency, String customerEmail);
}
