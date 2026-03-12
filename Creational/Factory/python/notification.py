"""
notification.py — The Product Interface (Python)

Defines the abstract base class that all concrete notification channels
must implement. Client code depends on this ABC, never on concrete classes.
"""

from abc import ABC, abstractmethod


# The Product Interface
class Notification(ABC):
    """Abstract base class for all notification channels."""

    @abstractmethod
    def send(self, recipient: str, message: str) -> None:
        """
        Send a notification to the given recipient.

        Args:
            recipient: The target (email address, phone number, device token).
            message:   The message body to deliver.
        """
        pass
