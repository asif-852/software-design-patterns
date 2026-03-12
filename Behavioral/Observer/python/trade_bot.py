"""
trade_bot.py — Concrete Observer: Automated Trading Agent

Executes automated buy/sell orders based on configured price
targets. Buys when the price drops below a target floor and
sells when it rises above a target ceiling.
"""

from event_observer import EventObserver


# Concrete Observer — Automated Trader
class TradeBot(EventObserver):
    """Executes buy/sell orders based on price thresholds."""

    def __init__(
        self, bot_name: str, buy_below: float, sell_above: float
    ) -> None:
        self._bot_name = bot_name
        self._buy_below = buy_below
        self._sell_above = sell_above

    @property
    def bot_name(self) -> str:
        return self._bot_name

    def update(self, stock_symbol: str, price: float) -> None:
        """The Observer callback — evaluates price against trading rules."""
        if price < self._buy_below:
            print(
                f"  🤖 [{self._bot_name}] BUY order: {stock_symbol} "
                f"at ${price:.2f} (target below ${self._buy_below:.2f})"
            )
        elif price > self._sell_above:
            print(
                f"  🤖 [{self._bot_name}] SELL order: {stock_symbol} "
                f"at ${price:.2f} (target above ${self._sell_above:.2f})"
            )
