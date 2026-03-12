"""
payment_processor.py — The Target Interface (ABC)

Defines the standard payment processing interface that the
client code expects. Adapters must implement this contract.
"""

from abc import ABC, abstractmethod


# The Target Interface
class PaymentProcessor(ABC):
    """Abstract base class for payment processors."""

    @abstractmethod
    def process_payment(self, amount: float, currency: str, customer_email: str) -> str:
        """
        Process a payment through the gateway.

        Args:
            amount: Amount in dollars (e.g., 49.99)
            currency: ISO currency code (e.g., "USD")
            customer_email: Customer's email for receipt

        Returns:
            A confirmation message string.
        """
        pass
