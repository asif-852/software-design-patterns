"""
RequestHandler — The Component Abstract Base Class

Defines the interface for handling HTTP requests. Both the base handler
and all decorators implement this ABC to ensure a uniform `handle(request)` API.

See README.md for full pattern discussion and scenario details.
"""

from abc import ABC, abstractmethod


# The Component Interface
class RequestHandler(ABC):
    """Abstract base class for all request handlers."""

    @abstractmethod
    def handle(self, request: dict) -> dict:
        """
        Handle an HTTP request and return a response.

        Args:
            request: Dict with 'method', 'url', and 'headers' keys.

        Returns:
            Dict with 'status', 'headers', and 'body' keys.
        """
        pass
