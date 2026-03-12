"""
email_notification.py — Concrete Product (Python)

Implements the Notification ABC for the email channel.
Simulates sending an email via SMTP with subject line and formatting.
"""

from notification import Notification


# The Concrete Product — Email channel
class EmailNotification(Notification):
    """Simulates sending an email notification via SMTP."""

    def send(self, recipient: str, message: str) -> None:
        """
        Simulate sending an email.
        In production, this would integrate with an SMTP service like
        SendGrid, Mailgun, or AWS SES.
        """
        print(f"  📧 EMAIL NOTIFICATION")
        print(f"  To:      {recipient}")
        print(f"  Subject: New Notification")
        print(f"  Body:    {message}")
        print(f"  Via:     SMTP Gateway (smtp.example.com:587)")
        print(f"  Status:  ✓ Email delivered successfully")
