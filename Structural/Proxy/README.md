# Proxy Design Pattern

## What is the Proxy Pattern?

The Proxy pattern **provides a surrogate or placeholder for another object to control access to it**. A proxy object has the same interface as the real object, so the client can use it interchangeably — but the proxy adds a layer of control (lazy initialization, access checks, logging, caching, etc.) before delegating to the real object. It belongs to the **Structural** family of design patterns defined in the Gang of Four (GoF) book.

## Philosophy

Many objects are expensive to create, live in remote processes, or require access control — but client code shouldn't have to care about any of this. The Proxy pattern introduces a **stand-in** that implements the same interface as the real object. The client talks to the proxy as if it were the real thing; the proxy decides *when* and *how* to forward the request.

**Key ideas:**
- **Same interface** — The proxy and the real object implement the same contract, making them interchangeable from the client's perspective.
- **Controlled access** — The proxy can defer creation, enforce permissions, cache results, or add logging before delegating.
- **Transparency** — Client code never needs to know whether it's talking to a proxy or the real object.
- **Separation of concerns** — Cross-cutting behavior (caching, security, lazy loading) lives in the proxy, not in the real object or the client.
- **Open/Closed Principle** — You can introduce new proxy behavior without modifying existing subjects or clients.

## Real-World Use Cases

1. **Virtual proxies (lazy loading)** — ORMs like Hibernate and SQLAlchemy use proxy objects for related entities that are only fetched from the database when accessed.
2. **Browser image loading** — Browsers display a placeholder while a large image downloads in the background, swapping in the real image once ready.
3. **Remote proxies (RPC)** — gRPC stubs and Java RMI proxies represent remote objects as local ones, hiding network communication from client code.
4. **Protection proxies (access control)** — API gateways and middleware check authentication/authorization before forwarding requests to back-end services.
5. **Caching proxies** — CDNs like Cloudflare cache responses from origin servers and serve cached copies to reduce load and latency.
6. **Smart references** — C++ smart pointers (`std::shared_ptr`) wrap raw pointers to add reference counting and automatic deallocation.

## Key Participants

```
┌────────────────────────────────────────────────────┐
│                  «interface»                       │
│                     Image                          │
│                  (The Subject)                     │
├────────────────────────────────────────────────────┤
│ + display(): void                                  │
└──────────────┬─────────────────┬───────────────────┘
               │                 │
               ▼                 ▼
┌──────────────────────┐  ┌──────────────────────────┐
│ HighResolutionImage  │  │       ImageProxy          │
│ (The Real Subject)   │  │       (The Proxy)         │
├──────────────────────┤  ├──────────────────────────┤
│ - filename: string   │  │ - filename: string       │
│ - imageData: bytes   │  │ - realImage: Image | null│
├──────────────────────┤  ├──────────────────────────┤
│ + display(): void    │  │ + display(): void        │
│ - loadFromDisk()     │  │   → lazy-creates         │
│   (expensive!)       │  │     HighResolutionImage   │
│                      │  │     on first call         │
└──────────────────────┘  └──────────────────────────┘
```

## Pros

- ✅ **Deferred initialization** — Expensive objects are created only when actually needed, saving memory and startup time.
- ✅ **Transparent to client** — Clients program to the interface; swapping a proxy in or out requires zero client changes.
- ✅ **Separation of concerns** — The real object focuses on its core logic; cross-cutting concerns live in the proxy.
- ✅ **Open/Closed Principle** — New proxies can be introduced without modifying existing subjects or clients.
- ✅ **Flexible control** — The same pattern supports caching, logging, access control, and remote communication.

## Cons

- ❌ **Added complexity** — Every proxied class requires a new proxy class with the same interface.
- ❌ **Performance overhead** — The extra indirection adds a (usually negligible) cost per call.
- ❌ **Debugging difficulty** — Stack traces pass through proxy layers, making it harder to trace real behavior.
- ❌ **Interface synchronization** — If the real subject's interface changes, every proxy must be updated in lockstep.
- ❌ **Potential confusion** — Developers may be unaware they're working with a proxy, leading to unexpected behavior with identity checks or timing.

## When NOT to Use It

- When the object is **cheap to create** — a proxy adds pointless indirection.
- When the interface is **volatile** — frequent changes force every proxy to update.
- When **transparency is harmful** — some contexts require the client to distinguish between the real and proxy object.
- When a simpler approach (e.g., a factory method or a lazy-initialized field) **accomplishes the same goal** without the full pattern.
- When overuse leads to **proxy chains** — multiple layers of proxies wrapping each other become a maintenance nightmare.

---

## Scenario: Image Gallery with Lazy Loading

Loading high-resolution images is one of the most expensive operations in any application — reading megabytes from disk, decoding pixel data, and allocating large buffers. In an image gallery, dashboard, or CMS, users may browse dozens of thumbnails but only view a handful at full resolution.

A **`ImageProxy`** acts as a stand-in for a `HighResolutionImage`. Both implement the same `Image` interface with a `display()` method. When the client calls `display()` on the proxy:

1. **First call** → The proxy creates the real `HighResolutionImage`, which triggers the expensive disk load. Then it delegates `display()` to the real image.
2. **Subsequent calls** → The proxy reuses the cached real image and delegates directly — no reloading.

The client simply holds a list of `Image` objects and calls `display()`, never knowing or caring whether it's talking to a proxy or the real thing.

### How the Demo Works

1. **Create an array of proxied images** — Instantiate `ImageProxy` objects with filenames. No disk loading happens yet.
2. **Display each image for the first time** — The proxy lazily loads the real image, then displays it.
3. **Display each image again** — The proxy delegates to the already-loaded real image (no reload).
4. **Observe the output** — First call shows "Loading..." + "Displaying...", second call shows only "Displaying...".

### Files per Language

| File | Role |
|------|------|
| `Image` / `image` | Subject — the common interface with `display()` |
| `HighResolutionImage` / `high_resolution_image` | Real Subject — expensive object that loads image data from disk |
| `ImageProxy` / `image_proxy` | The Proxy — defers creation of the real image until first `display()` call |
| `Main` / `index` / `main` | Entry point that demos lazy loading behavior |

### Running the Examples

```bash
# JavaScript
node Structural/Proxy/javascript/index.js

# TypeScript
npx tsx Structural/Proxy/typescript/index.ts

# Python
cd Structural/Proxy/python && python main.py

# Java
cd Structural/Proxy/java && javac *.java && java Main
```
