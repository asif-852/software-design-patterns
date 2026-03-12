"""
LoggingDecorator — Concrete Decorator (Logging Middleware)

Logs the incoming request method and URL before passing the request
to the next handler in the chain. This is the first layer of middleware.
"""

from request_handler_decorator import RequestHandlerDecorator


# The Concrete Decorator — Logging
class LoggingDecorator(RequestHandlerDecorator):
    """Logs request details before and response status after delegation."""

    def handle(self, request: dict) -> dict:
        print(
            f"  [LoggingDecorator] Incoming request: "
            f"{request['method']} {request['url']}"
        )

        response = super().handle(request)

        print(f"  [LoggingDecorator] Response status: {response['status']}")

        return response
