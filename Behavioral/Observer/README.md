# Observer Design Pattern

## What is the Observer Pattern?

The Observer pattern defines a **one-to-many dependency** between objects so that when one object (the *Subject*) changes state, **all its dependents** (the *Observers*) are **notified and updated automatically**. It belongs to the **Behavioral** family of design patterns defined in the Gang of Four (GoF) book.

## Philosophy

Software systems are full of situations where one piece of data changing must trigger reactions in many other places. A stock price changes and dashboards must refresh, alerts must fire, and trading bots must evaluate their rules. A user posts a message and notification services, analytics pipelines, and feed renderers all need to know.

Without the Observer pattern, the subject ends up calling each dependent directly — tightly coupling it to every consumer. Adding a new consumer means modifying the subject, violating the **Open/Closed Principle**. Removing a consumer requires careful surgery inside the subject code.

The Observer pattern solves this by letting consumers **register** themselves with the subject. The subject maintains a list of observers and broadcasts state changes to all of them — without knowing or caring what they do with the information:

**Key ideas:**
- **Loose coupling** — The subject knows only that its observers implement an `update()` interface; it knows nothing about their concrete classes.
- **Open/Closed Principle** — New observers are added by creating a new class and subscribing; nothing existing changes.
- **Event-driven architecture** — State changes propagate as events, decoupling the "what happened" from the "what to do about it."
- **Dynamic relationships** — Observers can subscribe and unsubscribe at runtime, making the system highly flexible.
- **Broadcast communication** — One state change fans out to an arbitrary number of listeners with zero additional effort from the subject.

## Real-World Use Cases

1. **UI frameworks** — React, Angular, Vue: component state changes trigger re-renders of all subscribed child components and views.
2. **Event systems / message brokers** — Kafka, RabbitMQ, Redis Pub/Sub: producers emit events; any number of consumers subscribe and react independently.
3. **DOM event listeners** — `addEventListener` in browsers: multiple handlers subscribe to a single DOM event (click, scroll, resize).
4. **Reactive programming** — RxJS Observables, Project Reactor, Python `asyncio` streams: data flows through pipelines of observers that transform, filter, and react.
5. **Model-View-Controller (MVC)** — The Model notifies Views of state changes; Views update without the Model knowing their rendering logic.
6. **Webhooks & notifications** — GitHub, Stripe, Slack: external services push events to any number of registered webhook endpoints.
7. **Monitoring & logging** — Prometheus, Datadog: metric collectors observe instrumented services and trigger dashboards and alerts on threshold crossings.

## Key Participants

```
                      ┌──────────────────────────┐
                      │   «Interface/Abstract»    │
                      │      EventObserver        │
                      ├──────────────────────────┤
                      │ + update(symbol, price)   │
                      └──────────────────────────┘
                                ▲ implements
          ┌─────────────────────┼─────────────────────┐
          │                     │                     │
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ «ConcreteObserver│ │ «ConcreteObserver│ │ «ConcreteObserver│
│  PriceDisplay    │ │   PriceAlert     │ │    TradeBot      │
├──────────────────┤ ├──────────────────┤ ├──────────────────┤
│ + update(s, p)   │ │ + update(s, p)   │ │ + update(s, p)   │
└──────────────────┘ └──────────────────┘ └──────────────────┘
                                ▲ observes
                      ┌──────────────────────────┐
                      │       «Subject»           │
                      │      StockMarket          │
                      ├──────────────────────────┤
                      │ - observers: List         │
                      │ + subscribe(observer)     │
                      │ + unsubscribe(observer)   │
                      │ + notify()                │
                      │ + setPrice(symbol, price) │
                      └──────────────────────────┘
```

## Pros

- ✅ **Loose coupling** — The subject depends only on the observer interface, not on concrete observer classes.
- ✅ **Open/Closed Principle** — New observers are added as new classes without touching the subject or existing observers.
- ✅ **Dynamic subscription** — Observers can join and leave at runtime, enabling highly flexible event-driven systems.
- ✅ **Broadcast communication** — A single state change automatically propagates to all interested parties.
- ✅ **Reusability** — Observer classes can be reused across different subjects that share the same notification interface.
- ✅ **Separation of Concerns** — The subject handles state; each observer handles its own reaction logic.

## Cons

- ❌ **Unexpected updates** — When many observers are chained, a single state change can trigger a cascade of updates that is hard to trace and debug.
- ❌ **Memory leaks** — "Lapsed listener" problem: if observers forget to unsubscribe, the subject holds references to them, preventing garbage collection.
- ❌ **Order dependency** — The notification order among observers is typically undefined; relying on a specific order introduces fragile coupling.
- ❌ **Performance overhead** — Broadcasting to a large number of observers on every state change can become expensive.
- ❌ **Complexity** — For simple cases with one or two dependents, a direct method call is clearer than a full pub/sub infrastructure.

## When NOT to Use It

- When there is only **one dependent** — a direct method call is simpler and more readable.
- When the update frequency is **extremely high** and observer count is large — the broadcast overhead may become a bottleneck.
- When observers need to **respond synchronously in a guaranteed order** — Observer does not define ordering semantics.
- When you need **bidirectional communication** — Observer is inherently one-way (subject → observer); a Mediator pattern may be more appropriate.
- When a **reactive library** (RxJS, Reactor, Combine) is already in use — it provides Observer semantics with richer operators, so layering a handwritten Observer adds redundancy.

---

## Scenario: Stock Market Price Alerting System

In this example, we implement a **Stock Market Price Alerting System** — a simplified version of how production trading platforms propagate real-time market data to multiple consumers.

A `StockMarket` (the *Subject*) tracks current prices for multiple stock symbols. When a price changes, it notifies all registered observers. Three types of observer are subscribed:

- **PriceDisplay** — A live dashboard that logs every price update it receives, simulating a real-time ticker UI. It tracks a name (e.g., "Main Dashboard") to distinguish multiple displays.
- **PriceAlert** — An alert system configured with a high threshold and a low threshold. When a stock's price crosses either boundary, it fires a warning to the console.
- **TradeBot** — An automated trading agent configured with a buy-below target and a sell-above ceiling. When a price drops below the target it executes a "BUY" order; when it rises above the ceiling it executes a "SELL" order.

Without the Observer pattern, the `StockMarket` would need direct references to dashboards, alert engines, and trading bots — tightly coupling data to every consumer. With Observer, the market simply broadcasts and each subscriber reacts independently.

### How the Demo Works

1. **Setup & subscription** — Three observers (PriceDisplay, PriceAlert, TradeBot) subscribe to the StockMarket.
2. **Price updates** — Several price changes are pushed; all observers react according to their logic.
3. **Threshold alerts** — PriceAlert fires warnings when prices cross configured boundaries.
4. **Automated trading** — TradeBot executes buy/sell logic based on price movements.
5. **Dynamic unsubscription** — PriceDisplay unsubscribes mid-session; subsequent updates no longer reach it.
6. **Continued operation** — Remaining observers continue to receive and process updates independently.

### Files per Language

| File | Role |
|------|------|
| `EventObserver` / `event_observer` | The Observer Interface — defines the `update(symbol, price)` contract |
| `StockMarket` / `stock_market` | The Subject — manages observer list, subscribe/unsubscribe, notify |
| `PriceDisplay` / `price_display` | Concrete Observer — logs every price update to the console |
| `PriceAlert` / `price_alert` | Concrete Observer — fires warnings on threshold crossings |
| `TradeBot` / `trade_bot` | Concrete Observer — executes automated buy/sell orders |
| `Main` / `index` / `main` | Entry point that demos the full Observer lifecycle |

### Running the Examples

```bash
# JavaScript
node Behavioral/Observer/javascript/index.js

# TypeScript
npx tsx Behavioral/Observer/typescript/index.ts

# Python
cd Behavioral/Observer/python && python main.py

# Java
cd Behavioral/Observer/java && javac *.java && java Main
```
