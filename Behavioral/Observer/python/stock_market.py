"""
stock_market.py — The Subject (Observable)

Maintains a list of observers and notifies them whenever a
stock price changes. This is the core of the Observer pattern:
the subject knows nothing about its observers beyond the
update() interface.
"""

from event_observer import EventObserver


# The Subject
class StockMarket:
    """Observable that tracks stock prices and notifies observers."""

    def __init__(self) -> None:
        self._observers: list[EventObserver] = []
        self._prices: dict[str, float] = {}

    def subscribe(self, observer: EventObserver) -> None:
        """Subscribe an observer to receive price update notifications."""
        self._observers.append(observer)

    def unsubscribe(self, observer: EventObserver) -> None:
        """Unsubscribe an observer so it no longer receives notifications."""
        self._observers.remove(observer)

    def _notify(self, stock_symbol: str, price: float) -> None:
        """Notify all subscribed observers of a price change."""
        for observer in self._observers:
            observer.update(stock_symbol, price)

    def set_price(self, stock_symbol: str, price: float) -> None:
        """Set a new price for a stock and broadcast the change."""
        self._prices[stock_symbol] = price
        self._notify(stock_symbol, price)
