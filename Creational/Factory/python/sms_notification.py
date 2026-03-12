"""
sms_notification.py — Concrete Product (Python)

Implements the Notification ABC for the SMS channel.
Simulates sending a text message via a mobile gateway.
"""

from notification import Notification


# The Concrete Product — SMS channel
class SmsNotification(Notification):
    """Simulates sending an SMS notification via a mobile gateway."""

    def send(self, recipient: str, message: str) -> None:
        """
        Simulate sending an SMS.
        In production, this would integrate with a service like
        Twilio, Vonage (Nexmo), or AWS SNS.
        """
        truncated = message[:157] + "..." if len(message) > 160 else message

        print(f"  📱 SMS NOTIFICATION")
        print(f"  To:       {recipient}")
        print(f"  Message:  {truncated}")
        print(f"  Chars:    {len(message)}/160")
        print(f"  Via:      SMS Gateway (Twilio)")
        print(f"  Status:   ✓ SMS delivered successfully")
