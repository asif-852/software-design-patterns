"""
main.py — Singleton Pattern Demo (Python)

See the pattern-level README.md for the full discussion on philosophy,
use cases, pros/cons, and when NOT to use the Singleton pattern.

▸ PYTHON-SPECIFIC NOTES
  Python offers several ways to implement Singleton:
  1. Override __new__  (used here) — simplest and most explicit.
  2. Metaclass approach — define a SingletonMeta(type) metaclass.
  3. Module-level instance — Python modules are themselves singletons;
     simply creating a module-level object is often "Pythonic enough."
  4. Decorator approach — wrap a class with a singleton decorator.

  For thread-safety in multi-threaded Python, wrap the creation check
  with threading.Lock().

Run: python main.py
"""

from logger import Logger
from app import AppService


def main():
    # ── 1. Get the Logger instance from the main scope ──
    main_logger = Logger()
    main_logger.set_log_level("DEBUG")
    main_logger.info("Application started.")

    # ── 2. Create services that independently obtain the Logger ──
    auth_service = AppService("AuthService")
    order_service = AppService("OrderService")

    # ── 3. Services use the logger — entries go to the SAME instance ──
    auth_service.process_request(101)
    order_service.process_request(202)
    order_service.handle_error("OUT_OF_STOCK")

    # ── 4. Prove it's a true Singleton ──
    another_reference = Logger()
    print("\n--- Singleton Verification ---")
    print(f"main_logger is another_reference? {main_logger is another_reference}")  # True

    # ── 5. Inspect shared log history ──
    print(f"\nTotal log entries: {len(main_logger.get_history())}")
    print("All entries were written to the SAME Logger instance ✓")


if __name__ == "__main__":
    main()
