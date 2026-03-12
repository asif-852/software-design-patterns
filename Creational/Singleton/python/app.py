"""
app.py — A Simulated Application Service

This module represents a separate part of the application that also
needs logging. It imports the same Logger singleton and writes to it.
When the main entry point later inspects the log history, the entries
from this service will be present — proving the instance is shared.
"""

from logger import Logger


class AppService:
    """A service that uses the shared Logger singleton."""

    def __init__(self, service_name: str):
        self.service_name = service_name
        # ── Access the same Singleton instance ──
        self.logger = Logger()

    def process_request(self, request_id: int) -> None:
        self.logger.info(
            f"[{self.service_name}] Processing request #{request_id}..."
        )
        self.logger.debug(
            f"[{self.service_name}] Validated payload for request #{request_id}"
        )
        self.logger.info(
            f"[{self.service_name}] Request #{request_id} completed successfully."
        )

    def handle_error(self, error_code: str) -> None:
        self.logger.error(
            f"[{self.service_name}] Encountered error: {error_code}"
        )
