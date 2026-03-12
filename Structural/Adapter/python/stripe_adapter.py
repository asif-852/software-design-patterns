"""
stripe_adapter.py — The Adapter (Stripe)

Wraps StripeApi behind the PaymentProcessor interface.
Converts dollars → cents and delegates to StripeApi.make_charge().
"""

from payment_processor import PaymentProcessor
from stripe_api import StripeApi


class StripeAdapter(PaymentProcessor):
    """Adapts the StripeApi to the PaymentProcessor interface."""

    def __init__(self) -> None:
        # The Adaptee instance
        self._stripe_api = StripeApi()

    def process_payment(self, amount: float, currency: str, customer_email: str) -> str:
        """
        Adapts process_payment() to StripeApi.make_charge().
        - Converts amount from dollars to cents
        - Converts currency to lowercase (Stripe convention)
        """
        print(f"\n  [StripeAdapter] Adapting process_payment() → make_charge()")
        print(f"    Converting: ${amount} → {round(amount * 100)} cents")

        amount_in_cents: int = round(amount * 100)
        currency_code: str = currency.lower()

        return self._stripe_api.make_charge(amount_in_cents, currency_code, customer_email)
