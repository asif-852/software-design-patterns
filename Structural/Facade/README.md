# Facade Design Pattern

## What is the Facade Pattern?

The Facade pattern **provides a unified, simplified interface to a complex subsystem**. Instead of forcing client code to interact with dozens of classes, a Facade exposes a handful of high-level methods that coordinate the subsystem internally. It belongs to the **Structural** family of design patterns defined in the Gang of Four (GoF) book.

## Philosophy

As software grows, subsystems become intricate webs of interdependent classes. Client code that works directly with these subsystems becomes tightly coupled to implementation details — fragile, hard to read, and difficult to maintain. The Facade pattern introduces a **boundary of simplicity**: one object that knows how to talk to the complex parts so that nobody else has to.

**Key ideas:**
- **Simplified interface** — Reduce a complex API surface to a few meaningful operations.
- **Decoupling** — Clients depend on the Facade, not on subsystem internals. Subsystems can change freely behind the Facade.
- **Layered architecture** — Facades naturally define layers; each layer hides the complexity beneath it.
- **Not restrictive** — The Facade doesn't prevent direct subsystem access when advanced clients need it; it simply provides a convenient default path.
- **Single entry point** — Common multi-step workflows are encapsulated into single method calls.

## Real-World Use Cases

1. **ORM frameworks** — `User.save()` in Django or ActiveRecord hides SQL generation, connection pooling, transaction management, and validation behind one method call.
2. **Cloud SDKs** — `S3Client.putObject()` in the AWS SDK abstracts authentication, HTTP connection management, retries, multipart uploads, and checksum verification.
3. **Build tools** — `npm run build` orchestrates TypeScript compilation, bundling, tree-shaking, minification, and asset hashing through a single command.
4. **Game engines** — `Game.start()` in Unity or Unreal initializes the rendering pipeline, physics engine, audio system, input handling, and scene graph.
5. **Payment gateways** — `Stripe.charges.create()` hides fraud detection, currency conversion, bank communication, and webhook dispatching.
6. **Compiler front-ends** — A `Compiler.compile(source)` method orchestrates lexing, parsing, semantic analysis, optimization, and code generation.

## Key Participants

```
┌─────────────────────────────────────────────────────┐
│               HomeTheaterFacade                     │
│  (The Facade)                                       │
├─────────────────────────────────────────────────────┤
│ + watchMovie(title): void                           │
│ + endMovie(): void                                  │
├─────────────────────────────────────────────────────┤
│  Coordinates the subsystems below:                  │
└──────┬──────────┬──────────┬──────────┬─────────────┘
       │          │          │          │
       ▼          ▼          ▼          ▼
┌───────────┐ ┌──────────┐ ┌─────────┐ ┌──────────────┐
│ Amplifier │ │Streaming │ │Projector│ │TheaterLights │
│           │ │Player    │ │         │ │              │
├───────────┤ ├──────────┤ ├─────────┤ ├──────────────┤
│ + on()    │ │ + on()   │ │ + on()  │ │ + on()       │
│ + off()   │ │ + off()  │ │ + off() │ │ + off()      │
│ + set     │ │ + play() │ │ + set   │ │ + dim(level) │
│   Volume()│ │ + stop() │ │   Wide  │ │              │
│           │ │          │ │   Screen│ │              │
│           │ │          │ │   Mode()│ │              │
└───────────┘ └──────────┘ └─────────┘ └──────────────┘
   Subsystem     Subsystem   Subsystem    Subsystem
```

## Pros

- ✅ **Simplifies complex subsystems** — Clients call one or two methods instead of orchestrating many objects.
- ✅ **Decouples clients from subsystem internals** — Subsystem classes can be refactored or replaced without affecting client code.
- ✅ **Promotes layered architecture** — Facades naturally create well-defined layers with clear boundaries.
- ✅ **Doesn't restrict access** — Advanced clients can still bypass the Facade and use subsystems directly.
- ✅ **Reduces learning curve** — New developers can use the Facade without understanding every subsystem detail.

## Cons

- ❌ **Can become a "God Object"** — An overloaded Facade that tries to do everything becomes a maintenance burden.
- ❌ **Hides useful complexity** — Sometimes clients *need* fine-grained control that the Facade abstracts away.
- ❌ **Extra indirection** — Adding a Facade layer means one more class to maintain and one more call in the stack.
- ❌ **Risk of coupling the Facade itself** — The Facade can become tightly coupled to every subsystem, making it hard to modify.
- ❌ **False sense of simplicity** — Developers may ignore subsystem details they actually need to understand for debugging.

## When NOT to Use It

- When the subsystem is **already simple** — a Facade over one or two classes adds complexity, not simplicity.
- When clients **need full control** over every subsystem interaction — the Facade's abstraction gets in the way.
- When the subsystem **changes frequently** — the Facade must be updated on every change, becoming a bottleneck.
- When you'd end up with a **single massive Facade** — consider splitting into multiple focused Facades instead.
- When **performance is critical** — the extra layer of delegation adds overhead in hot paths.

---

## Scenario: Home Media Center

Setting up a home theater for movie night is surprisingly complex: you need to dim the ambient lights, turn on the projector and configure it for widescreen, power up the amplifier and set the volume just right, then turn on the streaming player and start the movie. Shutting everything down requires reversing the process in the correct order.

A **`HomeTheaterFacade`** wraps four subsystems — `Amplifier`, `StreamingPlayer`, `Projector`, and `TheaterLights` — and provides two simple methods:

- **`watchMovie(title)`** — Dims the lights, turns on the projector in widescreen mode, powers up the amplifier at a comfortable volume, and starts playing the movie.
- **`endMovie()`** — Stops the movie, powers off the player and amplifier, turns off the projector, and brings the lights back up.

### How the Demo Works

1. **Create the subsystems** — Instantiate Amplifier, StreamingPlayer, Projector, and TheaterLights.
2. **Create the Facade** — Pass all subsystems to the HomeTheaterFacade constructor.
3. **Watch a movie** — Call `watchMovie("Interstellar")` and observe each subsystem being configured in sequence.
4. **End the movie** — Call `endMovie()` and observe the orderly shutdown of all subsystems.

### Files per Language

| File | Role |
|------|------|
| `Amplifier` / `amplifier` | Subsystem — audio amplifier with on/off/volume control |
| `StreamingPlayer` / `streaming_player` | Subsystem — media player with on/off/play/stop |
| `Projector` / `projector` | Subsystem — video projector with on/off/widescreen mode |
| `TheaterLights` / `theater_lights` | Subsystem — ambient lighting with on/off/dim control |
| `HomeTheaterFacade` / `home_theater_facade` | The Facade — orchestrates all subsystems |
| `Main` / `index` / `main` | Entry point that demos the movie night workflow |

### Running the Examples

```bash
# JavaScript
node Structural/Facade/javascript/index.js

# TypeScript
npx tsx Structural/Facade/typescript/index.ts

# Python
cd Structural/Facade/python && python main.py

# Java
cd Structural/Facade/java && javac *.java && java Main
```
