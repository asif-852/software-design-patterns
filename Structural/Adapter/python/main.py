"""
main.py — Adapter Pattern Demo (Python)

See the pattern-level README.md for the full discussion on philosophy,
use cases, pros/cons, and when NOT to use the Adapter pattern.

▸ PYTHON-SPECIFIC NOTES
  - Python's ABC (Abstract Base Class) enforces the PaymentProcessor
    interface at instantiation time — attempting to create an instance
    of a subclass that doesn't implement process_payment() raises
    TypeError.
  - TypedDict is used for PayPalPaymentDetails to provide static type
    checking on the dict structure, catching key-name mismatches early.
  - An alternative Python approach is to use Protocol (structural
    subtyping) instead of ABC, enabling duck-typed adapters without
    explicit inheritance — idiomatic for loosely coupled systems.
  - In production Python projects (e.g., Django payments with
    django-payments, or FastAPI services), adapters are typically
    selected via a factory function keyed by a provider string from
    environment configuration.

Run: python main.py
"""

from payment_processor import PaymentProcessor
from stripe_adapter import StripeAdapter
from paypal_adapter import PayPalAdapter


def main() -> None:
    # ── 1. Process Payment via Stripe Adapter ──
    print("=== 1. Payment via Stripe Adapter ===")

    stripe_processor: PaymentProcessor = StripeAdapter()
    stripe_result: str = stripe_processor.process_payment(49.99, "USD", "alice@example.com")
    print(f"  Result: {stripe_result}\n")

    # ── 2. Process Payment via PayPal Adapter ──
    print("=== 2. Payment via PayPal Adapter ===")

    paypal_processor: PaymentProcessor = PayPalAdapter()
    paypal_result: str = paypal_processor.process_payment(29.95, "EUR", "bob@example.com")
    print(f"  Result: {paypal_result}\n")

    # ── 3. Polymorphic Processing ──
    print("=== 3. Polymorphic Processing (same interface, different providers) ===")

    processors: list[tuple[str, PaymentProcessor]] = [
        ("Stripe", StripeAdapter()),
        ("PayPal", PayPalAdapter()),
    ]

    orders: list[dict] = [
        {"amount": 120.00, "currency": "USD", "email": "charlie@example.com"},
        {"amount": 75.50, "currency": "GBP", "email": "diana@example.com"},
    ]

    for name, adapter in processors:
        for order in orders:
            print(f"\n--- {name}: ${order['amount']} {order['currency']} to {order['email']} ---")
            result = adapter.process_payment(
                order["amount"], order["currency"], order["email"]
            )
            print(f"  Result: {result}")

    print()


if __name__ == "__main__":
    main()
