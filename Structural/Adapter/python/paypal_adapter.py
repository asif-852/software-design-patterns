"""
paypal_adapter.py — The Adapter (PayPal)

Wraps PayPalApi behind the PaymentProcessor interface.
Converts individual arguments → a single PayPalPaymentDetails dict
and delegates to PayPalApi.send_payment().
"""

from payment_processor import PaymentProcessor
from paypal_api import PayPalApi, PayPalPaymentDetails


class PayPalAdapter(PaymentProcessor):
    """Adapts the PayPalApi to the PaymentProcessor interface."""

    def __init__(self) -> None:
        # The Adaptee instance
        self._paypal_api = PayPalApi()

    def process_payment(self, amount: float, currency: str, customer_email: str) -> str:
        """
        Adapts process_payment() to PayPalApi.send_payment().
        - Packages individual arguments into a PayPalPaymentDetails dict
        """
        print(f"\n  [PayPalAdapter] Adapting process_payment() → send_payment()")
        print(f"    Packaging args into PayPalPaymentDetails dict")

        payment_details: PayPalPaymentDetails = {
            "total": amount,
            "currency_code": currency,
            "recipient_email": customer_email,
        }

        return self._paypal_api.send_payment(payment_details)
