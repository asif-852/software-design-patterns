# Command Design Pattern

## What is the Command Pattern?

The Command pattern **encapsulates a request as an object**, thereby letting you parameterize clients with different requests, queue or log requests, and support **undoable operations**. The caller (Invoker) doesn't know— or care — what operation is being performed or who performs it; it simply tells the command object to `execute()`. It belongs to the **Behavioral** family of design patterns defined in the Gang of Four (GoF) book.

## Philosophy

Most interactive software needs to decouple **what** happens from **when** and **who triggers** it. A toolbar button, a keyboard shortcut, and a menu item may all perform the same operation — yet they shouldn't each contain a copy of that logic. Likewise, many applications need the ability to **undo** past actions, **redo** them, or **replay** a sequence of operations for macros and scripting.

Without the Command pattern, the invoker (e.g., a button handler) is tightly coupled to the receiver (e.g., the document). Adding undo/redo means scattering reverse-logic throughout the UI layer. Adding macro recording means duplicating execution paths.

The Command pattern solves this by introducing a **command object** between the invoker and the receiver:

**Key ideas:**
- **Encapsulate a request** — Each operation becomes a self-contained object that knows its receiver, the action to perform, and how to reverse it.
- **Decouple invoker from receiver** — The invoker holds a reference to a command, not to the object that does the actual work.
- **Undo/Redo support** — Each command stores enough state to reverse itself; an invoker can maintain history and redo stacks.
- **Composability** — Commands can be composed into macro-commands (composite pattern) or queued for deferred execution.
- **Single Responsibility** — The invoker manages *when* to execute; the command manages *what* to execute; the receiver manages *how* to execute.

## Real-World Use Cases

1. **Text editors & IDEs** — VS Code, IntelliJ IDEA, Vim: every keystroke, refactoring, and formatting action is a command object with `execute()` and `undo()`, enabling unlimited undo/redo history.
2. **GUI frameworks** — Qt, WPF, Swing: toolbar buttons, menu items, and keyboard shortcuts are all bound to command objects, decoupling the UI widget from the business logic.
3. **Database transactions** — ORMs and migration tools (Rails ActiveRecord, Alembic): each migration is a command with `up()` (execute) and `down()` (undo) methods.
4. **Game engines** — Unity, Unreal: player inputs are captured as command objects, enabling input replay, AI control, and networked multiplayer synchronization.
5. **Task queues & job schedulers** — Celery, Sidekiq, AWS SQS: each job is a serialized command object that a worker picks up and executes later.
6. **Smart home / IoT** — HomeKit, SmartThings: "turn on lights," "set thermostat to 72°F" are command objects routed to device receivers.

## Key Participants

```
                      ┌──────────────────────────┐
                      │   «Interface/Abstract»    │
                      │         Command            │
                      ├──────────────────────────┤
                      │  + execute()               │
                      │  + undo()                  │
                      └──────────────────────────┘
                                ▲ implements
          ┌─────────────────────┼─────────────────────┐
          │                     │                     │
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ «ConcreteCommand»│ │ «ConcreteCommand»│ │ «ConcreteCommand»│
│InsertTextCommand │ │DeleteTextCommand │ │ReplaceTextCommand│
├──────────────────┤ ├──────────────────┤ ├──────────────────┤
│ + execute()      │ │ + execute()      │ │ + execute()      │
│ + undo()         │ │ + undo()         │ │ + undo()         │
└──────────────────┘ └──────────────────┘ └──────────────────┘
          │                     │                     │
          └─────────────────────┼─────────────────────┘
                                │ calls
                      ┌──────────────────────────┐
                      │       «Receiver»           │
                      │      TextDocument          │
                      ├──────────────────────────┤
                      │ - content: string          │
                      │ + insert(pos, text)        │
                      │ + delete(pos, length)      │
                      │ + replace(old, new)        │
                      │ + getContent()             │
                      └──────────────────────────┘
                                ▲ uses
                      ┌──────────────────────────┐
                      │       «Invoker»            │
                      │      EditorInvoker         │
                      ├──────────────────────────┤
                      │ - history: Command[]       │
                      │ - redoStack: Command[]     │
                      │ + executeCommand(cmd)      │
                      │ + undo()                   │
                      │ + redo()                   │
                      │ + getHistory()             │
                      └──────────────────────────┘
```

## Pros

- ✅ **Undo/Redo** — Each command stores the state needed to reverse itself, making undo/redo trivial for the invoker.
- ✅ **Decoupling** — The invoker has zero knowledge of the receiver or the specifics of the operation.
- ✅ **Open/Closed Principle** — New commands are added as new classes without touching existing code.
- ✅ **Composability** — Commands can be grouped into macros, queued, logged, or serialized.
- ✅ **Single Responsibility** — UI/trigger logic, command logic, and receiver logic are cleanly separated.
- ✅ **Auditability** — A command history acts as a built-in audit trail of every operation performed.

## Cons

- ❌ **Class explosion** — Each distinct operation requires its own command class, which can clutter the codebase.
- ❌ **Complexity overhead** — For simple applications with no undo requirement, encapsulating every action as an object is over-engineering.
- ❌ **State management** — Undo logic can become complex when commands have side effects (file I/O, network calls) that are hard to reverse.
- ❌ **Memory usage** — Storing full command history with undo state can consume significant memory in long-running sessions.

## When NOT to Use It

- When operations are **simple and non-reversible** — if you never need undo/redo, the extra abstraction may not be worthwhile.
- When actions have **irreversible side effects** — sending an email or charging a credit card can't truly be "undone" by a command object.
- When **performance is critical** — the overhead of creating an object for every micro-operation (e.g., every keypress in a game loop) may be unacceptable.
- When the application is **small and static** — if there's only one action and it never changes, the pattern is unnecessary ceremony.
- When a **simple callback or event system** suffices — in languages with first-class functions, a plain function reference may be clearer than a Command class.

---

## Scenario: Text Editor with Undo/Redo

In this example, we implement a **Text Editor with Undo/Redo** — a simplified version of how production text editors (VS Code, Google Docs, Vim) handle user editing operations.

A text editor must support multiple editing operations, each of which can be **undone** and **redone**:
- **InsertTextCommand** — inserts a string at a specified position in the document. Undo removes the inserted text.
- **DeleteTextCommand** — deletes a specified number of characters starting at a position. Stores the deleted text so undo can restore it.
- **ReplaceTextCommand** — replaces the first occurrence of a search string with a replacement string. Stores the original so undo can restore it.

Without the Command pattern, the editor would need to track changes with ad-hoc state scattered across methods. With Command, each edit is a self-contained object that carries its own undo logic, and the `EditorInvoker` simply manages two stacks: **history** (for undo) and **redo**.

### How the Demo Works

1. **Execute commands** — Several insert, delete, and replace commands are executed in sequence, with the document state printed after each.
2. **Undo chain** — Commands are undone one at a time in reverse order, showing the document reverting step by step.
3. **Redo chain** — Commands are redone, showing the document moving forward again.
4. **Command history** — The full history of executed commands is printed as an audit log.

### Files per Language

| File | Role |
|------|------|
| `Command` / `command` | The Command Interface — defines `execute()` and `undo()` |
| `TextDocument` / `text_document` | The Receiver — holds document content with `insert`, `delete`, `replace` |
| `InsertTextCommand` / `insert_text_command` | Concrete Command — inserts text at a position |
| `DeleteTextCommand` / `delete_text_command` | Concrete Command — deletes text, stores deleted text for undo |
| `ReplaceTextCommand` / `replace_text_command` | Concrete Command — replaces a substring, stores original for undo |
| `EditorInvoker` / `editor_invoker` | The Invoker — manages history and redo stacks |
| `Main` / `index` / `main` | Entry point that demos command execution, undo, redo, and history |

### Running the Examples

```bash
# JavaScript
node Behavioral/Command/javascript/index.js

# TypeScript
npx tsx Behavioral/Command/typescript/index.ts

# Python
cd Behavioral/Command/python && python main.py

# Java
cd Behavioral/Command/java && javac *.java && java Main
```
