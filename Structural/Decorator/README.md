# Decorator Design Pattern

## What is the Decorator Pattern?

The Decorator pattern **attaches additional responsibilities to an object dynamically**. Decorators provide a flexible alternative to subclassing for extending functionality. Also known as a **Wrapper**, it belongs to the **Structural** family of design patterns defined in the Gang of Four (GoF) book.

## Philosophy

In real-world software, you often need to add behavior to individual objects — logging, caching, authentication, compression — without affecting other objects of the same class and without creating a combinatorial explosion of subclasses. Imagine a request handler that needs logging, auth, and compression: subclassing would require `LoggingHandler`, `AuthHandler`, `LoggingAuthHandler`, `LoggingAuthCompressionHandler`, etc.

The Decorator pattern solves this by wrapping an object inside another object that adds the new behavior, then delegating the original work to the wrapped object. Each decorator is independent — you can compose them in any order and any combination at runtime.

**Key ideas:**
- **Open/Closed Principle** — Add behavior without modifying existing classes.
- **Composition over inheritance** — Stack multiple behaviors using object wrapping instead of deep class hierarchies.
- **Single Responsibility** — Each decorator handles exactly one concern (logging, auth, etc.).
- **Runtime flexibility** — Decorators can be added, removed, or reordered at runtime.
- **Transparent wrapping** — The decorated object conforms to the same interface, so clients don't know the difference.

## Real-World Use Cases

1. **HTTP middleware pipelines** — Express.js, Django, Spring Boot, and ASP.NET Core use middleware (decorators) to layer logging, CORS, auth, and compression around a base request handler.
2. **Java I/O streams** — `BufferedInputStream(new FileInputStream(file))` wraps a raw file stream with buffering. Adding `GZIPInputStream` layers on decompression — classic Decorator.
3. **UI component styling** — React higher-order components (HOCs) and Angular decorators wrap components with additional rendering behavior (e.g., `withAuth(Dashboard)`).
4. **Logging/monitoring wrappers** — Production services wrap database clients or HTTP clients with decorators that add metrics, tracing, and retry logic.
5. **Caching layers** — A `CachingRepository` decorator wraps a `DatabaseRepository`, intercepting reads to check the cache first.
6. **Python decorators** — `@login_required`, `@cache`, `@retry` are syntactic sugar for the Decorator pattern, wrapping functions with additional behavior.

## Key Participants

```
┌──────────────────────────────────┐
│  «Interface» RequestHandler      │
├──────────────────────────────────┤
│ + handle(request): Response      │
└──────────────────────────────────┘
         ▲ implements
         │
    ┌────┴────────────────────────────────────┐
    │                                         │
┌───────────────┐       ┌─────────────────────────────────┐
│ «Concrete»    │       │ «Abstract» RequestHandlerDecorator│
│ BaseHandler   │       ├─────────────────────────────────┤
├───────────────┤       │ - wrapped: RequestHandler       │
│ + handle()    │       │ + handle(): delegates to wrapped│
└───────────────┘       └─────────────────────────────────┘
                                   ▲ extends
                    ┌──────────────┼──────────────┐
                    │              │              │
             ┌──────────┐  ┌──────────┐  ┌──────────────┐
             │ Logging   │  │ Auth     │  │ Compression  │
             │ Decorator │  │ Decorator│  │ Decorator    │
             └──────────┘  └──────────┘  └──────────────┘
```

## Pros

- ✅ **Open/Closed Principle** — New behaviors are added by writing new decorator classes; existing code stays untouched.
- ✅ **Flexible composition** — Decorators can be stacked in any order and any combination at runtime.
- ✅ **Single Responsibility** — Each decorator encapsulates exactly one concern.
- ✅ **Avoids class explosion** — No need for `LoggingAuthCompressionHandler` — just compose three small decorators.
- ✅ **Transparent to clients** — The decorated object has the same interface as the original.

## Cons

- ❌ **Many small objects** — A deeply decorated object involves several wrapper layers, which can be harder to debug.
- ❌ **Order sensitivity** — The order in which decorators are applied can matter (e.g., auth before logging vs. after).
- ❌ **Difficult to remove a specific wrapper** — Once composed, you can't easily "unwrap" a specific decorator from the chain.
- ❌ **Identity confusion** — `decorated !== original` even though they share an interface; equality checks can break.
- ❌ **Stack depth** — Very deep decorator chains can lead to deep call stacks and reduced readability.

## When NOT to Use It

- When a simple **subclass** suffices — if you only need one fixed enhancement, subclassing is simpler.
- When the **number of combinations is small** — three fixed combos don't justify the decorator infrastructure.
- When you need to **access internal state** of the wrapped object — decorators only work through the public interface.
- When **performance is critical** — each decorator adds a layer of indirection; in hot loops, this overhead may matter.
- When the **interface is unstable** — adding a method to the component interface requires updating every decorator.

---

## Scenario: HTTP Middleware Pipeline

In this example, we implement an **HTTP Middleware Pipeline** — a simplified version of how production web frameworks (Express.js, Django, Spring Boot) handle cross-cutting concerns like logging, authentication, and compression.

A web server defines a `RequestHandler` interface with a `handle(request)` method. The `BaseHandler` returns a simple `200 OK` response. Three decorators wrap the handler to add middleware-like behavior:

- **LoggingDecorator** — Logs the incoming request method and URL before passing it to the next handler.
- **AuthDecorator** — Checks for a valid `Authorization` header; rejects unauthorized requests with `401`.
- **CompressionDecorator** — Marks the response with a `Content-Encoding: gzip` header after the inner handler processes the request.

The decorators are composed as: `Compression(Auth(Logging(Base)))`. A request flows through each layer — logged, authenticated, processed, then compressed — demonstrating how responsibilities are layered without modifying the base handler.

### How the Demo Works

1. **Create the base handler** — A `BaseHandler` that returns `{ status: 200, body: "OK" }`.
2. **Wrap with decorators** — Stack Logging → Auth → Compression around the base handler.
3. **Send a valid request** — A request with a valid auth token passes through all layers successfully.
4. **Send an unauthorized request** — A request without a valid token is rejected by the `AuthDecorator` with a `401` status.
5. **Observe the pipeline** — Console output shows each decorator executing in order, proving the layered behavior.

### Files per Language

| File | Role |
|------|------|
| `RequestHandler` / `request_handler` | The Component interface — defines `handle(request)` |
| `BaseHandler` / `base_handler` | ConcreteComponent — returns a basic 200 OK response |
| `RequestHandlerDecorator` / `request_handler_decorator` | Abstract Decorator — wraps a RequestHandler and delegates |
| `LoggingDecorator` / `logging_decorator` | ConcreteDecorator — logs incoming request details |
| `AuthDecorator` / `auth_decorator` | ConcreteDecorator — validates authorization token |
| `CompressionDecorator` / `compression_decorator` | ConcreteDecorator — adds compression header to response |
| `Main` / `index` / `main` | Entry point that demos the middleware pipeline |

### Running the Examples

```bash
# JavaScript
node Structural/Decorator/javascript/index.js

# TypeScript
npx tsx Structural/Decorator/typescript/index.ts

# Python
cd Structural/Decorator/python && python main.py

# Java
cd Structural/Decorator/java && javac *.java && java Main
```
