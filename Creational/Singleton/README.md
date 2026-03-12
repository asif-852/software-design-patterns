# Singleton Design Pattern

## What is the Singleton Pattern?

The Singleton pattern ensures that a class has only **one instance** throughout the lifetime of an application, and provides a **single global access point** to that instance. It belongs to the **Creational** family of design patterns defined in the Gang of Four (GoF) book.

## Philosophy

Some resources should exist exactly once: a logging service, a configuration reader, a connection pool. Creating multiple copies wastes memory, causes inconsistencies, or leads to conflicts. The Singleton pattern formalizes this constraint by making the class itself responsible for controlling its instantiation.

**Key ideas:**
- **Controlled access** — The class gates its own construction.
- **Lazy initialization** — The instance is created only when first requested (not at program start), saving resources.
- **Global state** — The single instance acts as a shared state container accessible anywhere via a static method.

## Real-World Use Cases

1. **Logging frameworks** — Winston (Node.js), Log4j (Java), Python's `logging` module
2. **Configuration managers** — Reading `.env` or YAML once, sharing everywhere
3. **Database connection pools** — One pool shared by all services (e.g., HikariCP)
4. **Caches / Registries** — In-memory caches, service locators
5. **Thread pools** — A fixed set of workers managed centrally (e.g., `ExecutorService`)

## Key Participants

```
┌──────────────────┐
│    «Singleton»   │
│    Logger        │
├──────────────────┤
│ - instance       │  ← static, holds the one-and-only object
│ - logs[]         │  ← instance state (shared)
├──────────────────┤
│ + getInstance()  │  ← static factory / global access point
│ + info()         │
│ + warn()         │
│ + error()        │
└──────────────────┘
```

## Pros

- ✅ **Guarantees a single instance** — avoids duplicate resource allocation.
- ✅ **Lazy creation** — instance is only built when needed.
- ✅ **Global access** — any module can reach the instance without plumbing it through constructors.

## Cons

- ❌ **Hidden dependencies** — code that calls `getInstance()` has an implicit dependency that isn't visible in its constructor signature.
- ❌ **Hard to test** — global state makes unit tests order-dependent and mocking more difficult.
- ❌ **Thread-safety concerns** — in multi-threaded languages (Java, Python), extra care is needed to avoid race conditions during creation.
- ❌ **Violates Single Responsibility Principle** — the class manages both its core logic AND its own lifecycle.

## When NOT to Use It

- When you might need **multiple instances** in the future (e.g., per-tenant loggers in a multi-tenant SaaS app).
- When **dependency injection (DI)** is available — DI containers can manage "singleton scope" without hard-coding the pattern into your class.
- When **global mutable state** would make your code harder to reason about or test.

---

## Scenario: Application Logger

In this example, we implement a centralized **Logger** — a classic real-world use of the Singleton pattern. In any production application, you want a single, shared logging instance that:

- Maintains a **consistent log history** across the entire application.
- Is accessed from **multiple parts** of the codebase (services, controllers, utilities) without creating duplicate instances.
- Can be **configured once** (e.g., log level) and that configuration is globally respected.

### How the Demo Works

1. The entry point creates a `Logger` instance and configures it.
2. Two separate services (`AuthService`, `OrderService`) independently obtain the Logger.
3. Both services write log entries through the Logger.
4. The demo verifies that all references point to the **same object** and that the **log history is shared**.

### Files per Language

| File | Role |
|------|------|
| `Logger` / `logger` | The Singleton class — private constructor, static instance, public accessor |
| `AppService` / `app` | A consumer service that uses the Logger to demonstrate cross-module sharing |
| `Main` / `index` / `main` | Entry point that wires everything together and verifies singleton behavior |

### Running the Examples

```bash
# JavaScript
node Creational/Singleton/javascript/index.js

# TypeScript
npx tsx Creational/Singleton/typescript/index.ts

# Python
cd Creational/Singleton/python && python main.py

# Java
cd Creational/Singleton/java && javac *.java && java Main
```
