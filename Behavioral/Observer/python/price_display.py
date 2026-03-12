"""
price_display.py — Concrete Observer: Live Price Dashboard

Simulates a real-time ticker display that logs every price
update it receives from the StockMarket subject.
"""

from event_observer import EventObserver


# Concrete Observer — Live Dashboard
class PriceDisplay(EventObserver):
    """Logs every price update to the console."""

    def __init__(self, display_name: str) -> None:
        self._display_name = display_name

    @property
    def display_name(self) -> str:
        return self._display_name

    def update(self, stock_symbol: str, price: float) -> None:
        """The Observer callback — logs the updated stock price."""
        print(f"  [{self._display_name}] {stock_symbol}: ${price:.2f}")
