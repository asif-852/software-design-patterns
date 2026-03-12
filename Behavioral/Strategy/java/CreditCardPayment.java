/**
 * CreditCardPayment.java — Concrete Strategy
 *
 * Implements the PaymentStrategy interface for credit card payments.
 * Simulates card number masking, a 2.9% processing fee, and bank authorization.
 */

// Concrete Strategy: Credit Card Payment
public class CreditCardPayment implements PaymentStrategy {

    private final String cardNumber;
    private final String cardHolder;

    public CreditCardPayment(String cardNumber, String cardHolder) {
        this.cardNumber = cardNumber;
        this.cardHolder = cardHolder;
    }

    @Override
    public void pay(double amount) {
        String maskedCard = "****-****-****-" + cardNumber.substring(cardNumber.length() - 4);
        double fee = amount * 0.029;
        double total = amount + fee;

        System.out.println("  💳 Credit Card Payment");
        System.out.printf("     Card:          %s%n", maskedCard);
        System.out.printf("     Cardholder:    %s%n", cardHolder);
        System.out.printf("     Subtotal:      $%.2f%n", amount);
        System.out.printf("     Fee (2.9%%):    $%.2f%n", fee);
        System.out.printf("     Total charged: $%.2f%n", total);
        System.out.println("     Status:        ✔ Authorized by issuing bank");
    }
}
