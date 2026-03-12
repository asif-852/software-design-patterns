# Strategy Design Pattern

## What is the Strategy Pattern?

The Strategy pattern defines a **family of algorithms**, encapsulates each one in its own class, and makes them **interchangeable**. The client (called the *Context*) holds a reference to a strategy object and delegates the algorithmic work to it — without knowing which concrete algorithm is running. It belongs to the **Behavioral** family of design patterns defined in the Gang of Four (GoF) book.

## Philosophy

Software frequently needs to perform the same high-level operation in **multiple ways**. A checkout system might support credit cards, PayPal, and crypto. A compression utility might offer ZIP, GZIP, and BZIP2. A routing engine might switch between shortest-path, fastest-time, and fewest-transfers.

Without the Strategy pattern, these variations end up as tangled `if/else` or `switch` blocks inside the context class. Every new algorithm forces you to crack open that class and risk breaking existing behavior — a direct violation of the **Open/Closed Principle**.

The Strategy pattern solves this by extracting each algorithm into its own class behind a shared interface:

**Key ideas:**
- **Encapsulation of variation** — Each algorithm lives in its own class, fully self-contained and independently testable.
- **Open/Closed Principle** — Adding a new strategy means adding a new class; nothing existing changes.
- **Runtime flexibility** — The context can swap strategies on the fly based on user input, config, or business rules.
- **Composition over inheritance** — Behavior is composed by plugging in a strategy object, rather than inheriting from a behavior-specific subclass.
- **Single Responsibility** — The context handles orchestration; each strategy handles one algorithm.

## Real-World Use Cases

1. **Payment gateways** — Stripe, Shopify, Square: a checkout service delegates to different payment processor strategies (credit card, PayPal, Apple Pay, crypto) based on user selection.
2. **Sorting algorithms** — Java's `Collections.sort()` accepts a `Comparator` strategy; Python's `sorted()` accepts a `key` function — both let callers plug in custom comparison logic.
3. **Compression libraries** — 7-Zip, Apache Commons Compress: a compressor context delegates to ZIP, GZIP, BZIP2, or LZMA strategy classes.
4. **Authentication providers** — Passport.js, Spring Security: an auth manager delegates to OAuth, JWT, SAML, or LDAP strategies based on configuration.
5. **Shipping cost calculators** — Amazon, FedEx APIs: a shipping context selects ground, express, or overnight strategy to compute cost and delivery time.
6. **Tax calculation engines** — E-commerce platforms: a tax context delegates to region-specific strategies (US sales tax, EU VAT, GST) based on the customer's location.

## Key Participants

```
                      ┌──────────────────────────┐
                      │   «Interface/Abstract»    │
                      │     PaymentStrategy       │
                      ├──────────────────────────┤
                      │  + pay(amount)            │
                      └──────────────────────────┘
                                ▲ implements
          ┌─────────────────────┼─────────────────────┐
          │                     │                     │
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ «ConcreteStrategy│ │ «ConcreteStrategy│ │ «ConcreteStrategy│
│ CreditCardPayment│ │  PayPalPayment   │ │  CryptoPayment   │
├──────────────────┤ ├──────────────────┤ ├──────────────────┤
│ + pay(amount)    │ │ + pay(amount)    │ │ + pay(amount)    │
└──────────────────┘ └──────────────────┘ └──────────────────┘
                                ▲ uses
                      ┌──────────────────────────┐
                      │       «Context»           │
                      │    PaymentProcessor       │
                      ├──────────────────────────┤
                      │ - strategy: PaymentStrategy│
                      │ + setStrategy(strategy)   │
                      │ + checkout(amount)        │
                      └──────────────────────────┘
```

## Pros

- ✅ **Open/Closed Principle** — New payment methods are added as new classes without modifying the processor or any existing strategy.
- ✅ **Runtime swapping** — The processor can switch strategies dynamically (e.g., user changes payment method mid-checkout).
- ✅ **Isolated testing** — Each strategy is a small, focused class that can be unit-tested independently.
- ✅ **Eliminates conditionals** — Replaces complex `if/else` or `switch` blocks with polymorphic dispatch.
- ✅ **Composition over inheritance** — Avoids deep inheritance hierarchies; behavior is injected, not inherited.
- ✅ **Single Responsibility** — The context orchestrates; each strategy owns exactly one algorithm.

## Cons

- ❌ **Class explosion** — Each new algorithm requires a new class, which can clutter the codebase.
- ❌ **Client must know strategies** — Someone (client, factory, or config layer) still needs to decide which strategy to create.
- ❌ **Overkill for few algorithms** — If there are only two simple alternatives, a direct `if/else` may be clearer and more concise.
- ❌ **Shared state complexity** — If strategies need significant shared state from the context, data passing can become awkward.

## When NOT to Use It

- When the algorithm **never varies** — a single implementation doesn't need the abstraction.
- When variations are **trivially simple** (e.g., a boolean flag) — the overhead of separate classes isn't justified.
- When algorithms need **deep access to the context's internals** — heavy coupling defeats the purpose of Strategy.
- When a **functional approach** suffices — in languages with first-class functions (JS, Python, TS), passing a callback or lambda may be simpler than a full Strategy class hierarchy.
- When **dependency injection frameworks** already handle algorithm selection — adding an explicit Strategy layer may be redundant.

---

## Scenario: Payment Processing Service

In this example, we implement a **Payment Processing Service** — a simplified version of how production e-commerce platforms handle multiple payment methods at checkout.

An online store must support multiple payment methods, each with its own processing logic:
- **Credit Card** — validates and masks the card number, calculates a 2.9% processing fee, and simulates bank authorization.
- **PayPal** — authenticates via the user's email, calculates a 3.4% + $0.30 transaction fee, and simulates PayPal API confirmation.
- **Cryptocurrency** — validates the wallet address, applies a flat $2.50 network fee, and simulates blockchain confirmation with a transaction hash.

Without the Strategy pattern, the `PaymentProcessor` would contain a growing `switch` statement with the logic for every payment method — making it fragile and hard to extend. With Strategy, the processor simply delegates to whichever `PaymentStrategy` it currently holds.

### How the Demo Works

1. **Individual payments** — The processor is configured with each strategy one at a time and processes a payment, showing the strategy-specific output.
2. **Runtime strategy swap** — The processor starts with one strategy, then switches to another mid-execution — demonstrating the core power of the pattern.
3. **Polymorphic loop** — All strategies are iterated and invoked through the common interface, proving they are interchangeable.

### Files per Language

| File | Role |
|------|------|
| `PaymentStrategy` / `payment_strategy` | The Strategy Interface — defines the `pay(amount)` contract |
| `CreditCardPayment` / `credit_card_payment` | Concrete Strategy — card masking, 2.9% fee, authorization |
| `PayPalPayment` / `paypal_payment` | Concrete Strategy — email auth, 3.4% + $0.30 fee |
| `CryptoPayment` / `crypto_payment` | Concrete Strategy — wallet address, $2.50 network fee, tx hash |
| `PaymentProcessor` / `payment_processor` | The Context — holds strategy reference, delegates `checkout()` |
| `Main` / `index` / `main` | Entry point that demos strategy usage and prints results |

### Running the Examples

```bash
# JavaScript
node Behavioral/Strategy/javascript/index.js

# TypeScript
npx tsx Behavioral/Strategy/typescript/index.ts

# Python
cd Behavioral/Strategy/python && python main.py

# Java
cd Behavioral/Strategy/java && javac *.java && java Main
```
