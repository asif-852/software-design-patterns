"""
main.py — Builder Pattern Demo (Python)

See the pattern-level README.md for the full discussion on philosophy,
use cases, pros/cons, and when NOT to use the Builder pattern.

▸ PYTHON-SPECIFIC NOTES
  - Uses @property decorators on the Product for read-only access,
    paired with name-mangled (double-underscore) attributes to
    discourage external mutation.
  - Type hints are used throughout for clarity, following PEP 484.
  - Python's __str__ method provides natural pretty-printing when
    you pass an HttpRequest to print().
  - In Python, kwargs and dataclasses often reduce the need for a
    full Builder pattern, but the pattern is still valuable when
    construction involves validation, defaulting, and complex logic.

Run: python main.py
"""

import json
from http_request_builder import HttpRequestBuilder
from request_director import RequestDirector


def main() -> None:
    # ── 1. Build a request manually using the fluent Builder API ──
    print("=== 1. Manual Builder Usage ===\n")

    request1 = (
        HttpRequestBuilder()
        .set_url("https://api.example.com/users")
        .set_method("POST")
        .add_header("Content-Type", "application/json")
        .add_header("X-Request-ID", "abc-123")
        .set_body(json.dumps({"name": "Alice", "role": "admin"}))
        .set_timeout(5000)
        .set_auth("Bearer eyJhbGciOiJIUzI1NiIs...")
        .build()
    )

    print(request1)

    # ── 2. Build a minimal GET request (most fields use defaults) ──
    print("\n=== 2. Minimal GET Request ===\n")

    request2 = (
        HttpRequestBuilder()
        .set_url("https://api.example.com/health")
        .build()
    )

    print(request2)

    # ── 3. Use the Director for pre-configured request recipes ──
    print("\n=== 3. Director — JSON API GET ===\n")

    director = RequestDirector()

    json_get = director.build_json_api_get("https://api.example.com/products")
    print(json_get)

    print("\n=== 4. Director — Form POST ===\n")

    form_post = director.build_form_post(
        "https://api.example.com/login",
        "username=alice&password=secret",
    )
    print(form_post)

    print("\n=== 5. Director — Authenticated GET ===\n")

    auth_get = director.build_authenticated_get(
        "https://api.example.com/profile",
        "eyJhbGciOiJIUzI1NiIs...",
    )
    print(auth_get)

    # ── 4. Demonstrate immutability of the Product ──
    print("\n=== 6. Immutability Check ===\n")
    try:
        request1.url = "https://hacked.com"  # type: ignore
        print("Mutation succeeded (unexpected!)")
    except AttributeError:
        print("Cannot modify HttpRequest after build() — immutability enforced ✓")


if __name__ == "__main__":
    main()
