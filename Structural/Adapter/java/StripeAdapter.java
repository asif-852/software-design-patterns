/**
 * StripeAdapter.java — The Adapter (Stripe)
 *
 * Wraps StripeApi behind the PaymentProcessor interface.
 * Converts dollars → cents and delegates to StripeApi.makeCharge().
 */

public class StripeAdapter implements PaymentProcessor {

    // The Adaptee instance
    private final StripeApi stripeApi;

    public StripeAdapter() {
        this.stripeApi = new StripeApi();
    }

    /**
     * Adapts processPayment() to StripeApi.makeCharge().
     * - Converts amount from dollars to cents
     * - Converts currency to lowercase (Stripe convention)
     */
    @Override
    public String processPayment(double amount, String currency, String customerEmail) {
        System.out.println();
        System.out.println("  [StripeAdapter] Adapting processPayment() → makeCharge()");
        System.out.println("    Converting: $" + amount + " → " + Math.round(amount * 100) + " cents");

        int amountInCents = (int) Math.round(amount * 100);
        String currencyCode = currency.toLowerCase();

        return stripeApi.makeCharge(amountInCents, currencyCode, customerEmail);
    }
}
