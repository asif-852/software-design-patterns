"""
credit_card_payment.py — Concrete Strategy

Implements the PaymentStrategy interface for credit card payments.
Simulates card number masking, a 2.9% processing fee, and bank authorization.
"""

from payment_strategy import PaymentStrategy


# Concrete Strategy: Credit Card Payment
class CreditCardPayment(PaymentStrategy):
    """Processes payments via credit card."""

    def __init__(self, card_number: str, card_holder: str) -> None:
        self._card_number: str = card_number
        self._card_holder: str = card_holder

    def pay(self, amount: float) -> None:
        masked_card: str = "****-****-****-" + self._card_number[-4:]
        fee: float = amount * 0.029
        total: float = amount + fee

        print(f"  💳 Credit Card Payment")
        print(f"     Card:          {masked_card}")
        print(f"     Cardholder:    {self._card_holder}")
        print(f"     Subtotal:      ${amount:.2f}")
        print(f"     Fee (2.9%):    ${fee:.2f}")
        print(f"     Total charged: ${total:.2f}")
        print(f"     Status:        ✔ Authorized by issuing bank")
