"""
paypal_payment.py — Concrete Strategy

Implements the PaymentStrategy interface for PayPal payments.
Simulates email-based authentication and a 3.4% + $0.30 transaction fee.
"""

from payment_strategy import PaymentStrategy


# Concrete Strategy: PayPal Payment
class PayPalPayment(PaymentStrategy):
    """Processes payments via PayPal."""

    def __init__(self, email: str) -> None:
        self._email: str = email

    def pay(self, amount: float) -> None:
        fee: float = amount * 0.034 + 0.30
        total: float = amount + fee

        print(f"  🅿️  PayPal Payment")
        print(f"     Account:       {self._email}")
        print(f"     Subtotal:      ${amount:.2f}")
        print(f"     Fee (3.4%+$0.30): ${fee:.2f}")
        print(f"     Total charged: ${total:.2f}")
        print(f"     Status:        ✔ Confirmed by PayPal API")
