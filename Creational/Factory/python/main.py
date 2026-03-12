"""
main.py — Factory Pattern Demo (Python)

See the pattern-level README.md for the full discussion on philosophy,
use cases, pros/cons, and when NOT to use the Factory pattern.

▸ PYTHON-SPECIFIC NOTES
  - Python's ABC (Abstract Base Class) module enforces the product contract
    at instantiation time — you cannot create an instance of a class with
    unimplemented abstract methods.
  - The factory uses a dict registry ({ "email": EmailNotification, ... })
    rather than if/elif chains — a more Pythonic, data-driven approach
    that's easy to extend.
  - Python's duck typing means you could skip the ABC and rely on
    convention, but explicit ABCs make the contract clear and catch
    errors earlier.
  - In production Python, frameworks like dependency-injector or
    injector handle factory-like DI with decorators and containers.

Run: python main.py
"""

from notification_factory import NotificationFactory


def main() -> None:
    factory = NotificationFactory()

    # ── 1. Send an Email Notification ──
    print("=== 1. Email Notification ===\n")

    email_notification = factory.create_notification("email")
    email_notification.send("alice@example.com", "Your order #1234 has been shipped!")

    # ── 2. Send an SMS Notification ──
    print("\n=== 2. SMS Notification ===\n")

    sms_notification = factory.create_notification("sms")
    sms_notification.send("+1-555-0199", "Your verification code is 847293")

    # ── 3. Send a Push Notification ──
    print("\n=== 3. Push Notification ===\n")

    push_notification = factory.create_notification("push")
    push_notification.send("device-token-abc-123", "You have 3 new messages")

    # ── 4. Handle an unknown notification type (error case) ──
    print("\n=== 4. Unknown Type (Error Handling) ===\n")

    try:
        unknown = factory.create_notification("pigeon")
        unknown.send("rooftop", "Coo coo!")
    except ValueError as error:
        print(f"  ✗ Factory error: {error}")

    # ── 5. Demonstrate polymorphism — loop over different types ──
    print("\n=== 5. Polymorphic Dispatch ===\n")

    channels = ["email", "sms", "push"]
    recipients = ["bob@company.io", "+44-20-7946-0958", "device-xyz-789"]

    for channel, recipient in zip(channels, recipients):
        print(f"--- {channel.upper()} ---")
        notification = factory.create_notification(channel)
        notification.send(recipient, "System maintenance scheduled for tonight at 11 PM")
        print()


if __name__ == "__main__":
    main()
