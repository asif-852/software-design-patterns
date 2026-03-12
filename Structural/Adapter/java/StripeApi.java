/**
 * StripeApi.java — The Adaptee (Stripe)
 *
 * Simulates a third-party Stripe payment API with its own
 * method signature that is incompatible with PaymentProcessor.
 * Key difference: amount is expected in CENTS (int), not dollars.
 */

public class StripeApi {

    /**
     * Charge a customer via Stripe.
     *
     * @param amountInCents Amount in cents (e.g., 4999 for $49.99)
     * @param currencyCode  ISO currency code (e.g., "usd")
     * @param receiptEmail  Email for sending the receipt
     * @return Stripe charge confirmation
     */
    public String makeCharge(int amountInCents, String currencyCode, String receiptEmail) {
        System.out.println("  [StripeApi] makeCharge() called");
        System.out.println("    → amountInCents : " + amountInCents);
        System.out.println("    → currencyCode  : " + currencyCode);
        System.out.println("    → receiptEmail  : " + receiptEmail);
        return "Stripe charge successful: " + amountInCents + " " + currencyCode + " → " + receiptEmail;
    }
}
