"""
AuthDecorator — Concrete Decorator (Authentication Middleware)

Checks for a valid Authorization header before allowing the request
to proceed. If the token is missing or invalid, it short-circuits the
chain and returns a 401 Unauthorized response.
"""

from request_handler import RequestHandler
from request_handler_decorator import RequestHandlerDecorator


# The Concrete Decorator — Authentication
class AuthDecorator(RequestHandlerDecorator):
    """Validates the Authorization header before delegating."""

    def __init__(
        self,
        wrapped_handler: RequestHandler,
        valid_token: str = "Bearer secret-token",
    ) -> None:
        super().__init__(wrapped_handler)
        self._valid_token = valid_token

    def handle(self, request: dict) -> dict:
        auth_header = request.get("headers", {}).get("Authorization", "")

        if auth_header != self._valid_token:
            print(
                "  [AuthDecorator] ✖ Unauthorized — invalid or missing token"
            )
            return {
                "status": 401,
                "headers": {"Content-Type": "text/plain"},
                "body": "Unauthorized",
            }

        print("  [AuthDecorator] ✔ Token validated successfully")
        return super().handle(request)
