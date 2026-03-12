"""
payment_processor.py — The Context

Holds a reference to a PaymentStrategy and delegates payment processing
to it. The processor doesn't know which concrete strategy it's using —
it just calls pay(amount) on whatever strategy is currently set.
"""

from payment_strategy import PaymentStrategy


# The Context
class PaymentProcessor:
    """Processes payments by delegating to an interchangeable PaymentStrategy."""

    def __init__(self, strategy: PaymentStrategy) -> None:
        self._strategy: PaymentStrategy = strategy

    @property
    def strategy(self) -> PaymentStrategy:
        """Get the current payment strategy."""
        return self._strategy

    @strategy.setter
    def strategy(self, strategy: PaymentStrategy) -> None:
        """Swap the payment strategy at runtime."""
        self._strategy = strategy

    def checkout(self, amount: float) -> None:
        """Process a checkout with the current strategy."""
        if self._strategy is None:
            raise RuntimeError("No payment strategy configured")
        print(f"  Processing payment of ${amount:.2f}...\n")
        self._strategy.pay(amount)
