# Adapter Design Pattern

## What is the Adapter Pattern?

The Adapter pattern **converts the interface of a class into another interface that clients expect**. It lets classes work together that couldn't otherwise because of incompatible interfaces. Also known as a **Wrapper**, the Adapter acts as a translator between two incompatible systems. It belongs to the **Structural** family of design patterns defined in the Gang of Four (GoF) book.

## Philosophy

In real-world software, you frequently encounter a frustrating mismatch: your application is designed around a clean, well-defined interface, but the third-party service, legacy module, or external library you need to integrate exposes a **completely different API**. You can't modify the third-party code — and you shouldn't pollute your own codebase with provider-specific logic.

The Adapter pattern solves this by inserting a **thin translation layer** between your application's expected interface and the external system's actual interface. The adapter handles all the conversion details — renaming methods, transforming data types, repackaging arguments — so that the rest of your code remains blissfully unaware of the mismatch.

**Key ideas:**
- **Bridge incompatible interfaces** — Make an existing class work with others without modifying its source code.
- **Preserve the Open/Closed Principle** — Your client code remains untouched; only new adapter classes are added.
- **Single Responsibility** — The adapter's only job is translation; it doesn't add business logic.
- **Plug-and-play extensibility** — Adding a new third-party integration means writing one new adapter class, not refactoring the client.
- **Isolate vendor-specific logic** — If the vendor changes their API, only the adapter needs updating.

## Real-World Use Cases

1. **Payment gateways** — Stripe, PayPal, Braintree, and Square each have unique APIs; adapters wrap them behind a unified `PaymentProcessor` interface so the checkout flow is provider-agnostic.
2. **Database drivers** — JDBC (Java), DB-API (Python), and ADO.NET (.NET) adapt vendor-specific database protocols (MySQL, PostgreSQL, Oracle) to a standard interface.
3. **Logging frameworks** — SLF4J wraps Log4j, Logback, and java.util.logging behind a common API. Python's `logging` module adapters do the same for third-party logging services.
4. **Legacy system integration** — New microservices often need to consume SOAP/XML APIs from legacy systems; an adapter converts the old interface into a modern REST/JSON-compatible one.
5. **Cloud provider SDKs** — Multi-cloud libraries (e.g., Apache Libcloud, fog) wrap AWS, Azure, and GCP APIs behind a common interface for compute, storage, and networking.
6. **Frontend data fetching** — Libraries like Apollo Client adapt GraphQL APIs to a standard data-fetching interface that frameworks (React, Angular) consume uniformly.

## Key Participants

```
┌────────────────────────────────────┐
│   «Interface/Abstract» Target      │
│       PaymentProcessor             │
├────────────────────────────────────┤
│ + processPayment(amount, currency, │
│                   customerEmail)   │
└────────────────────────────────────┘
              ▲ implements
    ┌─────────┴──────────┐
    │                    │
┌──────────────┐  ┌──────────────┐
│  «Adapter»   │  │  «Adapter»   │
│StripeAdapter │  │PayPalAdapter │
├──────────────┤  ├──────────────┤
│+processPaym… │  │+processPaym… │
└──────┬───────┘  └──────┬───────┘
       │ delegates       │ delegates
       ▼                 ▼
┌──────────────┐  ┌──────────────┐
│  «Adaptee»   │  │  «Adaptee»   │
│  StripeApi   │  │  PayPalApi   │
├──────────────┤  ├──────────────┤
│+makeCharge(  │  │+sendPayment( │
│ amountCents, │  │ paymentObj)  │
│ currCode,    │  │              │
│ receiptEmail)│  │              │
└──────────────┘  └──────────────┘
```

## Pros

- ✅ **Single Responsibility** — The adapter class focuses solely on interface conversion, keeping translation logic isolated.
- ✅ **Open/Closed Principle** — New integrations are added by writing new adapter classes; existing code doesn't change.
- ✅ **Interchangeability** — The client can swap between providers at runtime by switching adapters.
- ✅ **Testability** — Adapters can be mocked or stubbed for unit testing without requiring access to external services.
- ✅ **Vendor isolation** — If a third-party API changes, only its adapter needs updating.

## Cons

- ❌ **Extra layer of indirection** — Each adapter adds a class to the codebase, which increases complexity.
- ❌ **Potential for leaky abstractions** — Not all capabilities of the adaptee may map cleanly to the target interface; forcing them can lead to awkward workarounds.
- ❌ **Over-engineering risk** — If you only ever have one integration and it's unlikely to change, an adapter may be unnecessary ceremony.
- ❌ **Feature mismatch** — Different adaptees may support different features; the adapter must either ignore features or expose a lowest-common-denominator interface.

## When NOT to Use It

- When you **control both interfaces** — if you can simply change one side to match the other, do that instead.
- When the **interfaces are already compatible** — wrapping a compatible API in an adapter adds pointless indirection.
- When you only have **one integration forever** — if there's no chance of a second provider, the adapter abstraction isn't earning its keep.
- When the **mismatch is trivial** — a single argument rename doesn't warrant a full adapter class; a thin wrapper function suffices.
- When **performance is critical** — in hot paths, the extra delegation can introduce measurable overhead.

---

## Scenario: Payment Gateway Integration

In this example, we implement a **Payment Gateway Integration** — a simplified version of how production e-commerce platforms (Shopify, Stripe Dashboard, WooCommerce) unify multiple payment providers behind a single interface.

An e-commerce application defines a standard `PaymentProcessor` interface with a `processPayment(amount, currency, customerEmail)` method. It needs to integrate with two third-party payment APIs that have **incompatible signatures**:

- **StripeApi** — uses `makeCharge(amountInCents, currencyCode, receiptEmail)`. The amount must be in **cents** (integer), not dollars.
- **PayPalApi** — uses `sendPayment(paymentDetails)` where `paymentDetails` is a **single object/dict** with fields `{ total, currencyCode, recipientEmail }`.

Without the Adapter pattern, the checkout code would be littered with `if provider === "stripe"` conditionals and conversion logic. With Adapter, each provider gets a thin wrapper class that translates the common interface into the provider's specific API.

### How the Demo Works

1. **Create adapters** — A `StripeAdapter` and a `PayPalAdapter` are instantiated, each wrapping its respective API.
2. **Process payments** — The client calls `processPayment(amount, currency, email)` on each adapter — the same call regardless of provider.
3. **Observe translations** — The output shows each adapter converting the standard call into the provider-specific format (e.g., dollars → cents for Stripe, individual args → object for PayPal).
4. **Polymorphic processing** — A list of adapters is iterated to demonstrate that the client treats all providers identically.

### Files per Language

| File | Role |
|------|------|
| `PaymentProcessor` / `payment_processor` | The Target Interface — defines `processPayment()` |
| `StripeApi` / `stripe_api` | Adaptee — third-party Stripe API with `makeCharge()` |
| `PayPalApi` / `paypal_api` | Adaptee — third-party PayPal API with `sendPayment()` |
| `StripeAdapter` / `stripe_adapter` | Adapter — wraps StripeApi behind PaymentProcessor |
| `PayPalAdapter` / `paypal_adapter` | Adapter — wraps PayPalApi behind PaymentProcessor |
| `Main` / `index` / `main` | Entry point that demos payment processing through both adapters |

### Running the Examples

```bash
# JavaScript
node Structural/Adapter/javascript/index.js

# TypeScript
npx tsx Structural/Adapter/typescript/index.ts

# Python
cd Structural/Adapter/python && python main.py

# Java
cd Structural/Adapter/java && javac *.java && java Main
```
