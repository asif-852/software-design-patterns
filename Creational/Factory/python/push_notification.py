"""
push_notification.py — Concrete Product (Python)

Implements the Notification ABC for the push notification channel.
Simulates sending a push alert to a mobile device.
"""

from notification import Notification


# The Concrete Product — Push Notification channel
class PushNotification(Notification):
    """Simulates sending a push notification to a mobile device."""

    def send(self, recipient: str, message: str) -> None:
        """
        Simulate sending a push notification.
        In production, this would integrate with Firebase Cloud Messaging (FCM),
        Apple Push Notification Service (APNs), or OneSignal.
        """
        print(f"  🔔 PUSH NOTIFICATION")
        print(f"  Device:   {recipient}")
        print(f"  Title:    New Notification")
        print(f"  Body:     {message}")
        print(f'  Payload:  {{ "alert": true, "badge": 1 }}')
        print(f"  Via:      Firebase Cloud Messaging (FCM)")
        print(f"  Status:   ✓ Push notification delivered successfully")
