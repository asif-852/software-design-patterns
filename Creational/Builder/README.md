# Builder Design Pattern

## What is the Builder Pattern?

The Builder pattern separates the **construction** of a complex object from its **representation**, allowing the same construction process to create different representations. It belongs to the **Creational** family of design patterns defined in the Gang of Four (GoF) book.

## Philosophy

When an object requires many configuration parameters — some mandatory, some optional, some interdependent — constructors become unwieldy. This is often called the **"telescoping constructor" problem**: you end up with dozens of constructor overloads or a single constructor with a long, error-prone parameter list.

The Builder pattern solves this by externalizing construction into a dedicated builder object with a **fluent API**:

**Key ideas:**
- **Step-by-step construction** — Set each field independently via named methods, in any order.
- **Fluent interface** — Methods return `this` (the builder itself), enabling clean method chaining.
- **Immutability of the product** — The final object is created in one shot via `build()`, and can be made immutable after construction.
- **Validation at build time** — The builder can enforce invariants (e.g., "URL is required") when `build()` is called, rather than in every constructor.
- **Optional Director** — A separate Director class can encode common recipes, reducing boilerplate for frequent configurations.

## Real-World Use Cases

1. **HTTP client libraries** — OkHttp (`Request.Builder`), Java 11 `HttpRequest.newBuilder()`, Python `requests.PreparedRequest`
2. **UI frameworks** — Android's `AlertDialog.Builder`, Jetpack Compose modifiers
3. **Query builders** — Knex.js, Hibernate Criteria API, Django ORM's queryset chaining
4. **Configuration objects** — gRPC `ManagedChannelBuilder`, AWS SDK client builders
5. **Test data factories** — Creating complex test fixtures with readable, intention-revealing code
6. **Document generation** — Building PDFs, HTML, or reports section by section

## Key Participants

```
┌────────────────────────┐
│      «Product»         │
│      HttpRequest       │
├────────────────────────┤
│ - url                  │
│ - method               │
│ - headers              │
│ - body                 │
│ - timeout              │
│ - auth                 │
├────────────────────────┤
│ + toString()           │
└────────────────────────┘
          ▲ creates
┌────────────────────────┐      uses      ┌─────────────────────────┐
│      «Builder»         │ ◄──────────── │      «Director»          │
│  HttpRequestBuilder    │               │   RequestDirector        │
├────────────────────────┤               ├──────────────────────────┤
│ - url                  │               │ + buildJsonApiGet()      │
│ - method               │               │ + buildFormPost()        │
│ - headers              │               │ + buildAuthenticatedGet()│
│ - body                 │               └──────────────────────────┘
│ - timeout              │
│ - auth                 │
├────────────────────────┤
│ + setUrl()             │
│ + setMethod()          │
│ + addHeader()          │
│ + setBody()            │
│ + setTimeout()         │
│ + setAuth()            │
│ + build()              │
└────────────────────────┘
```

## Pros

- ✅ **Eliminates telescoping constructors** — Each parameter has its own named setter, making code self-documenting.
- ✅ **Immutable products** — The object is fully configured before it's created, supporting safe concurrency.
- ✅ **Readable client code** — Fluent chaining reads almost like natural language.
- ✅ **Flexible construction** — The same builder process can produce different configurations.
- ✅ **Validation at build time** — Invariants are checked once, in one place.

## Cons

- ❌ **Extra classes** — Every product needs a companion builder class, which increases the class count.
- ❌ **Code duplication** — The builder mirrors the product's fields, which must be kept in sync.
- ❌ **Overkill for simple objects** — If a class has only 2–3 fields, a plain constructor is simpler.

## When NOT to Use It

- When the object has **few, mostly required** parameters — a simple constructor suffices.
- When the object is **mutable after creation** — setters on the object itself might be sufficient.
- When your language supports **named/default parameters** natively (e.g., Python `kwargs`, Kotlin default args) — the language may already solve the telescoping constructor problem.

---

## Scenario: HTTP Request Builder

In this example, we implement an **HTTP Request Builder** — a simplified version of how production HTTP client libraries let developers construct complex request objects step by step.

An HTTP request can have many optional parts:
- **URL** (required)
- **Method** (GET, POST, PUT, DELETE — defaults to GET)
- **Headers** (zero or more key-value pairs)
- **Body** (optional, used with POST/PUT)
- **Timeout** (optional, in milliseconds)
- **Authentication** (optional, e.g., Bearer token)

Without the Builder pattern, you'd need a constructor with 6+ parameters, most of which are optional. The Builder lets you configure only what you need, in any order, with a clean fluent API.

### How the Demo Works

1. **Manual building** — The client code creates an `HttpRequestBuilder`, chains setter calls, and calls `build()` to produce an immutable `HttpRequest`.
2. **Director usage** — A `RequestDirector` provides pre-configured recipes for common request types (JSON API GET, form POST, authenticated GET).
3. **Output** — Each built request is printed, showing all its configured fields.

### Files per Language

| File | Role |
|------|------|
| `HttpRequest` / `http_request` | The Product — immutable HTTP request holding URL, method, headers, body, timeout, auth |
| `HttpRequestBuilder` / `http_request_builder` | The Builder — fluent API that accumulates configuration and produces `HttpRequest` |
| `RequestDirector` / `request_director` | The Director — pre-built recipes for common request configurations |
| `Main` / `index` / `main` | Entry point that demos manual building, director usage, and prints results |

### Running the Examples

```bash
# JavaScript
node Creational/Builder/javascript/index.js

# TypeScript
npx tsx Creational/Builder/typescript/index.ts

# Python
cd Creational/Builder/python && python main.py

# Java
cd Creational/Builder/java && javac *.java && java Main
```
