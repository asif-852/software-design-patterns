import java.util.Map;

/**
 * PayPalApi.java — The Adaptee (PayPal)
 *
 * Simulates a third-party PayPal payment API with its own
 * method signature that is incompatible with PaymentProcessor.
 * Key difference: takes a single Map of payment details instead
 * of individual arguments.
 */

public class PayPalApi {

    /**
     * Send a payment via PayPal.
     *
     * @param paymentDetails PayPal-specific payment details map with keys:
     *                       "total", "currencyCode", "recipientEmail"
     * @return PayPal payment confirmation
     */
    public String sendPayment(Map<String, String> paymentDetails) {
        System.out.println("  [PayPalApi] sendPayment() called");
        System.out.println("    → total          : " + paymentDetails.get("total"));
        System.out.println("    → currencyCode   : " + paymentDetails.get("currencyCode"));
        System.out.println("    → recipientEmail : " + paymentDetails.get("recipientEmail"));
        return "PayPal payment successful: " + paymentDetails.get("total") + " "
                + paymentDetails.get("currencyCode") + " → " + paymentDetails.get("recipientEmail");
    }
}
