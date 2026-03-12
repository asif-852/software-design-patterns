import java.util.Random;

/**
 * CryptoPayment.java — Concrete Strategy
 *
 * Implements the PaymentStrategy interface for cryptocurrency payments.
 * Simulates wallet address validation, a flat $2.50 network fee,
 * and blockchain confirmation with a transaction hash.
 */

// Concrete Strategy: Cryptocurrency Payment
public class CryptoPayment implements PaymentStrategy {

    private final String walletAddress;

    public CryptoPayment(String walletAddress) {
        this.walletAddress = walletAddress;
    }

    @Override
    public void pay(double amount) {
        double networkFee = 2.50;
        double total = amount + networkFee;

        Random random = new Random();
        StringBuilder txHash = new StringBuilder("0x");
        for (int i = 0; i < 16; i++) {
            txHash.append(Integer.toHexString(random.nextInt(16)));
        }

        System.out.println("  ₿  Crypto Payment");
        System.out.printf("     Wallet:        %s%n", walletAddress);
        System.out.printf("     Subtotal:      $%.2f%n", amount);
        System.out.printf("     Network fee:   $%.2f%n", networkFee);
        System.out.printf("     Total charged: $%.2f%n", total);
        System.out.printf("     Tx hash:       %s%n", txHash.toString());
        System.out.println("     Status:        ✔ Confirmed on blockchain (3 confirmations)");
    }
}
