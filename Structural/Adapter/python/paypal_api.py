"""
paypal_api.py — The Adaptee (PayPal)

Simulates a third-party PayPal payment API with its own
method signature that is incompatible with PaymentProcessor.
Key difference: takes a single payment details dict instead
of individual arguments.
"""

from typing import TypedDict


class PayPalPaymentDetails(TypedDict):
    """PayPal's proprietary payment details structure."""
    total: float
    currency_code: str
    recipient_email: str


class PayPalApi:
    """Third-party PayPal API with an incompatible interface."""

    def send_payment(self, payment_details: PayPalPaymentDetails) -> str:
        """
        Send a payment via PayPal.

        Args:
            payment_details: PayPal-specific payment dict with
                             total, currency_code, and recipient_email.

        Returns:
            PayPal payment confirmation string.
        """
        print(f"  [PayPalApi] send_payment() called")
        print(f"    → total            : {payment_details['total']}")
        print(f"    → currency_code    : {payment_details['currency_code']}")
        print(f"    → recipient_email  : {payment_details['recipient_email']}")
        return (
            f"PayPal payment successful: {payment_details['total']} "
            f"{payment_details['currency_code']} → {payment_details['recipient_email']}"
        )
