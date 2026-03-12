import java.util.HashMap;
import java.util.Map;

/**
 * PayPalAdapter.java — The Adapter (PayPal)
 *
 * Wraps PayPalApi behind the PaymentProcessor interface.
 * Converts individual arguments → a single Map and delegates
 * to PayPalApi.sendPayment().
 */

public class PayPalAdapter implements PaymentProcessor {

    // The Adaptee instance
    private final PayPalApi payPalApi;

    public PayPalAdapter() {
        this.payPalApi = new PayPalApi();
    }

    /**
     * Adapts processPayment() to PayPalApi.sendPayment().
     * - Packages individual arguments into a paymentDetails Map
     */
    @Override
    public String processPayment(double amount, String currency, String customerEmail) {
        System.out.println();
        System.out.println("  [PayPalAdapter] Adapting processPayment() → sendPayment()");
        System.out.println("    Packaging args into paymentDetails Map");

        Map<String, String> paymentDetails = new HashMap<>();
        paymentDetails.put("total", String.valueOf(amount));
        paymentDetails.put("currencyCode", currency);
        paymentDetails.put("recipientEmail", customerEmail);

        return payPalApi.sendPayment(paymentDetails);
    }
}
