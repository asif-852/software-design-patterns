"""
payment_strategy.py — The Strategy Interface (Abstract Base Class)

Defines the contract that all concrete payment strategies must implement.
Python's ABC module enforces this at instantiation time — attempting to
create an instance of a class with unimplemented abstract methods raises
a TypeError.
"""

from abc import ABC, abstractmethod


# The Strategy Interface
class PaymentStrategy(ABC):
    """Abstract base class for payment strategies."""

    @abstractmethod
    def pay(self, amount: float) -> None:
        """
        Process a payment of the given amount.

        Args:
            amount: The payment amount in dollars.
        """
        pass
