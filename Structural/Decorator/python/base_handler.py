"""
BaseHandler — The Concrete Component

The core request handler that produces a simple 200 OK response.
Decorators wrap this handler to add additional behavior (logging, auth, etc.)
without modifying this class.
"""

from request_handler import RequestHandler


# The Concrete Component
class BaseHandler(RequestHandler):
    """Handles requests by returning a basic 200 OK response."""

    def handle(self, request: dict) -> dict:
        print(f"  [BaseHandler] Processing {request['method']} {request['url']}")
        return {
            "status": 200,
            "headers": {"Content-Type": "text/plain"},
            "body": f"Hello from {request['url']}",
        }
