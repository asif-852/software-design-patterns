"""
main.py — Strategy Pattern Demo (Python)

See the pattern-level README.md for the full discussion on philosophy,
use cases, pros/cons, and when NOT to use the Strategy pattern.

▸ PYTHON-SPECIFIC NOTES
  - Python's ABC module enforces the strategy contract at instantiation
    time — you cannot create an instance of a class with unimplemented
    abstract methods (raises TypeError).
  - The @property decorator is used on PaymentProcessor to provide a
    Pythonic getter/setter for the strategy, rather than explicit
    setStrategy() methods.
  - An alternative Python approach is to use plain functions (or lambdas)
    as strategies via duck typing, since Python has first-class functions.
    This is idiomatic for simple, stateless strategies.
  - In production Python, frameworks like dependency-injector or injector
    handle strategy-like DI with decorators and containers.

Run: python main.py
"""

from credit_card_payment import CreditCardPayment  # type: ignore
from paypal_payment import PayPalPayment  # type: ignore
from crypto_payment import CryptoPayment  # type: ignore
from payment_processor import PaymentProcessor  # type: ignore


def main() -> None:
    # ── 1. Pay with Credit Card ──
    print("=== 1. Credit Card Payment ===\n")

    card_strategy = CreditCardPayment("4111-1111-1111-1234", "Alice Johnson")
    processor = PaymentProcessor(card_strategy)
    processor.checkout(99.99)

    # ── 2. Pay with PayPal ──
    print("\n=== 2. PayPal Payment ===\n")

    paypal_strategy = PayPalPayment("alice@example.com")
    processor.strategy = paypal_strategy
    processor.checkout(49.95)

    # ── 3. Pay with Cryptocurrency ──
    print("\n=== 3. Cryptocurrency Payment ===\n")

    crypto_strategy = CryptoPayment("0x7a2F3cD19bE48A92d4e1f")
    processor.strategy = crypto_strategy
    processor.checkout(250.00)

    # ── 4. Runtime Strategy Swap ──
    print("\n=== 4. Runtime Strategy Swap ===\n")
    print("  Customer changes payment method mid-checkout...\n")

    processor.strategy = CreditCardPayment("5500-0000-0000-5678", "Bob Smith")
    print("  → Switched to Credit Card:\n")
    processor.checkout(150.00)

    print()
    processor.strategy = PayPalPayment("bob@company.io")
    print("  → Switched to PayPal:\n")
    processor.checkout(150.00)

    # ── 5. Polymorphic Dispatch ──
    print("\n=== 5. Polymorphic Dispatch ===\n")

    strategies = [
        CreditCardPayment("4222-2222-2222-9999", "Charlie Brown"),
        PayPalPayment("charlie@shop.com"),
        CryptoPayment("0xaBcDeF1234567890abcD"),
    ]

    labels = ["Credit Card", "PayPal", "Crypto"]

    for strategy, label in zip(strategies, labels):
        print(f"--- {label} ---")
        processor.strategy = strategy
        processor.checkout(75.00)
        print()


if __name__ == "__main__":
    main()
