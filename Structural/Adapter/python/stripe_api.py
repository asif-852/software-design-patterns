"""
stripe_api.py — The Adaptee (Stripe)

Simulates a third-party Stripe payment API with its own
method signature that is incompatible with PaymentProcessor.
Key difference: amount is expected in CENTS (integer), not dollars.
"""


class StripeApi:
    """Third-party Stripe API with an incompatible interface."""

    def make_charge(self, amount_in_cents: int, currency_code: str, receipt_email: str) -> str:
        """
        Charge a customer via Stripe.

        Args:
            amount_in_cents: Amount in cents (e.g., 4999 for $49.99)
            currency_code: ISO currency code (e.g., "usd")
            receipt_email: Email for sending the receipt

        Returns:
            Stripe charge confirmation string.
        """
        print(f"  [StripeApi] make_charge() called")
        print(f"    → amount_in_cents : {amount_in_cents}")
        print(f"    → currency_code   : {currency_code}")
        print(f"    → receipt_email   : {receipt_email}")
        return f"Stripe charge successful: {amount_in_cents} {currency_code} → {receipt_email}"
