"""
CompressionDecorator — Concrete Decorator (Compression Middleware)

After the inner handler produces a response, this decorator adds a
Content-Encoding: gzip header to simulate response compression.
In production, this would actually compress the response body.
"""

from request_handler_decorator import RequestHandlerDecorator


# The Concrete Decorator — Compression
class CompressionDecorator(RequestHandlerDecorator):
    """Adds gzip compression header to successful responses."""

    def handle(self, request: dict) -> dict:
        response = super().handle(request)

        # Only compress successful responses
        if response["status"] == 200:
            print(
                "  [CompressionDecorator] Compressing response body (gzip)"
            )
            response["headers"]["Content-Encoding"] = "gzip"
            response["body"] = f"[compressed] {response['body']}"

        return response
