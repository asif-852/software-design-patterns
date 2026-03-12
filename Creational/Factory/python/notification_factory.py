"""
notification_factory.py — The Factory (Python)

Central factory that maps notification type strings to concrete classes.
Client code calls create_notification(type) and receives a ready-to-use
Notification instance without knowing which concrete class was instantiated.
"""

from notification import Notification
from email_notification import EmailNotification
from sms_notification import SmsNotification
from push_notification import PushNotification


# The Factory — maps type strings to Concrete Products
class NotificationFactory:
    """Factory that creates notification instances based on channel type."""

    # Registry mapping type strings to concrete classes
    _registry: dict[str, type[Notification]] = {
        "email": EmailNotification,
        "sms": SmsNotification,
        "push": PushNotification,
    }

    def create_notification(self, notification_type: str) -> Notification:
        """
        Create a notification instance for the given channel type.

        Args:
            notification_type: One of "email", "sms", or "push".

        Returns:
            A concrete Notification instance.

        Raises:
            ValueError: If the type is not recognized.
        """
        normalized = notification_type.lower()
        notification_class = self._registry.get(normalized)

        if notification_class is None:
            supported = ", ".join(self._registry.keys())
            raise ValueError(
                f'Unknown notification type: "{notification_type}". '
                f"Supported types: {supported}"
            )

        return notification_class()
