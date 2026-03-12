"""
main.py — Observer Pattern Demo (Python)

See the pattern-level README.md for the full discussion on philosophy,
use cases, pros/cons, and when NOT to use the Observer pattern.

▸ PYTHON-SPECIFIC NOTES
  - Python's ABC (Abstract Base Class) mechanism prevents direct
    instantiation of EventObserver, enforcing the interface contract.
  - Type hints (str, float, list[], dict[]) are used throughout for
    clarity and static analysis (mypy, Pyright).
  - @property decorators expose observer names as read-only attributes,
    following Pythonic encapsulation conventions.
  - In production Python, libraries like PyPubSub, Blinker, or
    asyncio-based event loops provide mature Observer/event-bus
    implementations with async support, error handling, and filtering.

Run: python main.py
"""

from stock_market import StockMarket  # type: ignore
from price_display import PriceDisplay  # type: ignore
from price_alert import PriceAlert  # type: ignore
from trade_bot import TradeBot  # type: ignore

# ── 1. Setup: Create Subject and Observers ──
print("=== 1. Setup: Subscribe Observers ===\n")

market = StockMarket()

dashboard = PriceDisplay("Main Dashboard")
mobile_app = PriceDisplay("Mobile App")
alert = PriceAlert("Portfolio Alert", high_threshold=200.0, low_threshold=100.0)
bot = TradeBot("AlphaBot", buy_below=105.0, sell_above=195.0)

market.subscribe(dashboard)
market.subscribe(mobile_app)
market.subscribe(alert)
market.subscribe(bot)

print("  Subscribed: Main Dashboard, Mobile App, Portfolio Alert, AlphaBot\n")

# ── 2. Price Updates — All Observers React ──
print("=== 2. Price Updates — All Observers React ===\n")

market.set_price("AAPL", 150.0)
print()
market.set_price("GOOGL", 175.0)

# ── 3. Threshold Alert Triggered ──
print("\n=== 3. Threshold Alert Triggered ===\n")

market.set_price("AAPL", 210.0)  # triggers HIGH alert
print()
market.set_price("GOOGL", 95.0)  # triggers LOW alert

# ── 4. TradeBot Executes Orders ──
print("\n=== 4. TradeBot Executes Orders ===\n")

market.set_price("AAPL", 98.0)   # triggers BUY (below 105)
print()
market.set_price("GOOGL", 198.0) # triggers SELL (above 195)

# ── 5. Dynamic Unsubscription ──
print("\n=== 5. Dynamic Unsubscription ===\n")
print("  Unsubscribing: Main Dashboard\n")

market.unsubscribe(dashboard)

market.set_price("AAPL", 160.0)  # dashboard will NOT receive this
print()
print("  ↑ Notice: Main Dashboard no longer appears in the output.\n")

# ── 6. Continued Operation ──
print("=== 6. Continued Operation ===\n")

market.set_price("TSLA", 220.0)  # new stock, triggers HIGH alert + SELL
print()
market.set_price("TSLA", 90.0)   # triggers LOW alert + BUY
