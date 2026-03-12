"""
event_observer.py — The Observer Interface (Abstract Base Class)

Defines the contract that all concrete observers must implement.
Python's ABC mechanism ensures that any subclass without an
update() override cannot be instantiated.
"""

from abc import ABC, abstractmethod


# The Observer Interface
class EventObserver(ABC):
    """Abstract base for all stock market observers."""

    @abstractmethod
    def update(self, stock_symbol: str, price: float) -> None:
        """
        Called by the Subject when a stock price changes.

        Args:
            stock_symbol: The ticker symbol (e.g., "AAPL").
            price: The new price.
        """
        ...
