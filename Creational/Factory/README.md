# Factory Design Pattern

## What is the Factory Pattern?

The Factory Method pattern defines an interface for creating objects, but lets subclasses or a dedicated factory decide **which class to instantiate**. Instead of calling constructors directly, client code asks a factory to produce the right object based on some input — a string, an enum, a configuration flag, etc. It belongs to the **Creational** family of design patterns defined in the Gang of Four (GoF) book.

## Philosophy

In real-world software, the exact type of object you need often isn't known until runtime. Hard-coding constructor calls (`new EmailSender()`, `new SmsSender()`) scatters creation logic throughout the codebase and violates the **Open/Closed Principle**: adding a new type means editing every call site.

The Factory pattern solves this by centralizing object creation behind a single method:

**Key ideas:**
- **Decoupling** — Client code depends on an abstraction (interface/base class), not on concrete implementations.
- **Single Responsibility** — Object creation logic lives in one place, separate from business logic.
- **Open/Closed Principle** — Adding a new product type means adding a new class and updating the factory — no changes to client code.
- **Runtime flexibility** — The factory can decide which class to instantiate based on configuration, user input, environment variables, or any other runtime data.

## Real-World Use Cases

1. **Notification services** — Twilio, AWS SNS, Firebase Cloud Messaging: a single API dispatches to email, SMS, push, or webhook channels based on configuration.
2. **Database drivers** — ORMs like Hibernate, SQLAlchemy, or Prisma create the correct database dialect/driver based on a connection string.
3. **UI component libraries** — React, Angular Material: a component factory renders platform-specific widgets (iOS vs. Android vs. Web).
4. **Payment gateways** — Stripe, PayPal, Braintree: a payment processor factory returns the correct gateway adapter based on the merchant's configuration.
5. **Logging frameworks** — SLF4J, Python `logging`, Winston: logger factories create handlers for console, file, or remote destinations.
6. **Document exporters** — Export-to-PDF, CSV, Excel: an exporter factory returns the right serializer for the requested format.

## Key Participants

```
                    ┌──────────────────────────┐
                    │    «Interface/Base»       │
                    │      Notification         │
                    ├──────────────────────────┤
                    │ + send(recipient, message)│
                    └──────────────────────────┘
                              ▲ implements
          ┌───────────────────┼───────────────────┐
          │                   │                   │
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ «ConcreteProduct│ │ «ConcreteProduct│ │ «ConcreteProduct│
│ EmailNotification│ │ SmsNotification │ │ PushNotification│
├─────────────────┤ ├─────────────────┤ ├─────────────────┤
│ + send()        │ │ + send()        │ │ + send()        │
└─────────────────┘ └─────────────────┘ └─────────────────┘
          ▲ creates               ▲ creates             ▲ creates
          └───────────────────┬───────────────────┘
                    ┌─────────────────────────┐
                    │       «Factory»          │
                    │   NotificationFactory    │
                    ├──────────────────────────┤
                    │ + createNotification(type)│
                    └──────────────────────────┘
```

## Pros

- ✅ **Loose coupling** — Client code works with the `Notification` interface; it never imports or references concrete classes.
- ✅ **Easy to extend** — Adding a new channel (e.g., Slack, Webhook) requires only a new class and a one-line factory update.
- ✅ **Centralized creation logic** — All instantiation decisions live in one place, making them easy to audit and modify.
- ✅ **Testability** — You can substitute mock/stub notifications in tests without changing client code.
- ✅ **Runtime flexibility** — Channel selection can be driven by config files, database records, or user preferences.

## Cons

- ❌ **Extra abstraction layer** — For simple programs with only one or two types, the factory adds unnecessary indirection.
- ❌ **Factory can become a god object** — If many unrelated types are funneled through one factory, it accumulates too much responsibility.
- ❌ **Parallel class hierarchies** — Each new product requires a corresponding factory update, which can grow tedious.

## When NOT to Use It

- When there is **only one concrete type** and no foreseeable need for alternatives — just use the constructor directly.
- When object creation is **trivial** (no configuration, no conditional logic) — the factory adds complexity without value.
- When your language supports **first-class functions** and the "products" are simple enough to be represented as callbacks or lambdas rather than full classes.
- When **dependency injection frameworks** (Spring, Guice, NestJS) already handle object wiring — an explicit factory may be redundant.

---

## Scenario: Cross-Platform Notification Service

In this example, we implement a **Cross-Platform Notification Service** — a simplified version of how production notification platforms dispatch messages through different channels.

A notification service must support multiple delivery channels:
- **Email** — formatted messages sent via SMTP (e.g., Mailgun, SendGrid)
- **SMS** — short text messages sent via mobile gateways (e.g., Twilio)
- **Push Notification** — alerts sent to mobile devices (e.g., Firebase Cloud Messaging)

Without the Factory pattern, client code would need to know about every concrete notification class and decide which to instantiate — scattering `if/else` or `switch` logic everywhere. The Factory centralizes this: you ask for a notification by type, and the factory returns the right one.

### How the Demo Works

1. **Factory creation** — The client creates a `NotificationFactory` and requests notifications by type string (`"email"`, `"sms"`, `"push"`).
2. **Sending notifications** — Each notification's `send(recipient, message)` method simulates delivery through its channel, printing channel-specific details.
3. **Error handling** — Requesting an unknown type (e.g., `"pigeon"`) demonstrates the factory's validation behavior.

### Files per Language

| File | Role |
|------|------|
| `Notification` / `notification` | The Interface/Base — defines the `send(recipient, message)` contract |
| `EmailNotification` / `email_notification` | Concrete Product — simulates email delivery with subject, SMTP details |
| `SmsNotification` / `sms_notification` | Concrete Product — simulates SMS delivery with character count, gateway info |
| `PushNotification` / `push_notification` | Concrete Product — simulates push notification with payload, device token |
| `NotificationFactory` / `notification_factory` | The Factory — maps type strings to concrete notification classes |
| `Main` / `index` / `main` | Entry point that demos factory usage and prints results |

### Running the Examples

```bash
# JavaScript
node Creational/Factory/javascript/index.js

# TypeScript
npx tsx Creational/Factory/typescript/index.ts

# Python
cd Creational/Factory/python && python main.py

# Java
cd Creational/Factory/java && javac *.java && java Main
```
