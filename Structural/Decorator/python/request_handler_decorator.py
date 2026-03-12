"""
RequestHandlerDecorator — The Abstract Decorator

Wraps a RequestHandler and delegates the `handle()` call to it.
Concrete decorators extend this class to inject additional behavior
before or after delegation.
"""

from request_handler import RequestHandler


# The Abstract Decorator
class RequestHandlerDecorator(RequestHandler):
    """Base decorator that wraps a RequestHandler and delegates to it."""

    def __init__(self, wrapped_handler: RequestHandler) -> None:
        self._wrapped_handler = wrapped_handler

    @property
    def wrapped_handler(self) -> RequestHandler:
        """Access the wrapped handler."""
        return self._wrapped_handler

    def handle(self, request: dict) -> dict:
        return self._wrapped_handler.handle(request)
