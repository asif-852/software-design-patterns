"""
price_alert.py — Concrete Observer: Threshold Alert System

Monitors stock prices and fires a warning when a price
crosses above the configured high threshold or below the
configured low threshold.
"""

from event_observer import EventObserver


# Concrete Observer — Threshold Alert
class PriceAlert(EventObserver):
    """Fires alerts when prices cross configured thresholds."""

    def __init__(
        self, alert_name: str, high_threshold: float, low_threshold: float
    ) -> None:
        self._alert_name = alert_name
        self._high_threshold = high_threshold
        self._low_threshold = low_threshold

    @property
    def alert_name(self) -> str:
        return self._alert_name

    def update(self, stock_symbol: str, price: float) -> None:
        """The Observer callback — checks price against thresholds."""
        if price >= self._high_threshold:
            print(
                f"  ⚠ [{self._alert_name}] HIGH ALERT: {stock_symbol} "
                f"reached ${price:.2f} (threshold: ${self._high_threshold:.2f})"
            )
        elif price <= self._low_threshold:
            print(
                f"  ⚠ [{self._alert_name}] LOW ALERT: {stock_symbol} "
                f"dropped to ${price:.2f} (threshold: ${self._low_threshold:.2f})"
            )
