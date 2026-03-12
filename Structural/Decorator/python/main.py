"""
Decorator Pattern — HTTP Middleware Pipeline (Python)

Entry point demonstrating the Decorator pattern by composing middleware
decorators around a base HTTP request handler.

See README.md for full pattern discussion and scenario details.

Language-specific notes:
- Python's ABC (Abstract Base Class) enforces the `handle()` contract at
  instantiation time — you can't create an object that forgets to implement it.
- The `@property` decorator on `wrapped_handler` follows Pythonic conventions
  for controlled attribute access.
- Python also has its own `@decorator` syntax (e.g., `@login_required`) which
  is syntactic sugar for the same concept applied to functions.
- Type hints are used throughout for clarity but are not enforced at runtime.
"""

import json

from base_handler import BaseHandler
from logging_decorator import LoggingDecorator
from auth_decorator import AuthDecorator
from compression_decorator import CompressionDecorator


def main() -> None:
    # --- Build the decorated pipeline: Compression(Auth(Logging(Base))) ---
    base_handler = BaseHandler()
    with_logging = LoggingDecorator(base_handler)
    with_auth = AuthDecorator(with_logging)
    pipeline = CompressionDecorator(with_auth)

    # --- Demo 1: Authorized request ---
    print("=" * 60)
    print("Demo 1: Authorized Request")
    print("=" * 60)

    authorized_request = {
        "method": "GET",
        "url": "/api/users",
        "headers": {"Authorization": "Bearer secret-token"},
    }

    response_1 = pipeline.handle(authorized_request)
    print(f"\n  Final Response: {json.dumps(response_1, indent=2)}\n")

    # --- Demo 2: Unauthorized request ---
    print("=" * 60)
    print("Demo 2: Unauthorized Request")
    print("=" * 60)

    unauthorized_request = {
        "method": "POST",
        "url": "/api/admin",
        "headers": {"Authorization": "Bearer wrong-token"},
    }

    response_2 = pipeline.handle(unauthorized_request)
    print(f"\n  Final Response: {json.dumps(response_2, indent=2)}\n")

    # --- Demo 3: Custom decorator composition ---
    print("=" * 60)
    print("Demo 3: Logging-Only Pipeline (no auth, no compression)")
    print("=" * 60)

    logging_only_pipeline = LoggingDecorator(BaseHandler())

    simple_request = {
        "method": "GET",
        "url": "/health",
        "headers": {},
    }

    response_3 = logging_only_pipeline.handle(simple_request)
    print(f"\n  Final Response: {json.dumps(response_3, indent=2)}\n")


if __name__ == "__main__":
    main()
