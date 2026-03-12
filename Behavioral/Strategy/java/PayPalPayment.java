/**
 * PayPalPayment.java — Concrete Strategy
 *
 * Implements the PaymentStrategy interface for PayPal payments.
 * Simulates email-based authentication and a 3.4% + $0.30 transaction fee.
 */

// Concrete Strategy: PayPal Payment
public class PayPalPayment implements PaymentStrategy {

    private final String email;

    public PayPalPayment(String email) {
        this.email = email;
    }

    @Override
    public void pay(double amount) {
        double fee = amount * 0.034 + 0.30;
        double total = amount + fee;

        System.out.println("  🅿️  PayPal Payment");
        System.out.printf("     Account:       %s%n", email);
        System.out.printf("     Subtotal:      $%.2f%n", amount);
        System.out.printf("     Fee (3.4%%+$0.30): $%.2f%n", fee);
        System.out.printf("     Total charged: $%.2f%n", total);
        System.out.println("     Status:        ✔ Confirmed by PayPal API");
    }
}
