# Agent Instructions for Software Design Patterns Project

This document provides guidelines for AI agents (like Antigravity) when working on this repository. Follow these instructions strictly to maintain consistency across the educational examples.

## 1. Multi-Language Consistency
- **Scenario Alignment**: When implementing a pattern, use the SAME conceptual example across all 4 languages (JS, TS, Python, Java). For instance, if the `Factory` pattern is demonstrated using a "UI Button" example, implement "UI Button" for all four languages.
- **Naming**: Keep class, method, and variable names as similar as possible across languages, while adhering to language-specific casing conventions (e.g., camelCase for JS/TS/Java, snake_case for Python).

## 2. Implementation Standards
- **Idiomatic Code**: Use language-specific best practices:
    - **JS**: Use modern ES6+ syntax (classes, arrow functions).
    - **TS**: Use interfaces and explicit types for all pattern components.
    - **Python**: Use type hints, `@property` decorators, and ABCs (Abstract Base Classes) where appropriate.
    - **Java**: Follow strict OOP principles, use access modifiers (`private`, `protected`), and ensure file names match `public class` names.
- **Minimal Dependencies**: Do not introduce external libraries or frameworks for these examples unless absolutely necessary for the pattern.

## 3. Educational Clarity
- **Comments**: Annotate the key roles of the design pattern within the code (e.g., `// The Singleton Instance`, `# The Concrete Strategy`).
- **Explanation**: Add a brief header comment at the top of each supporting module file explaining its role in the pattern.

## 4. Modular File Structure
- **Modules**: Favor small, modular files over large single files. For example, in Java, put the Interface, Concrete Classes, and Main demo in separate `.java` files within the language folder.
- **Entry Point**: Always include a `Main.java`, `index.js`, `index.ts`, `main.py`, etc., that serves as the entry point to run the demo.

## 5. Documentation Standard
Each pattern folder must contain a **`README.md`** with a comprehensive discussion covering:
- **What is the pattern?** — A clear definition.
- **Philosophy** — What core problem does it solve? What principle does it embody?
- **Real-world use cases** — Concrete examples from production software.
- **Key participants** — The classes/roles involved in the pattern.
- **Pros & Cons** — Advantages and disadvantages of using the pattern.
- **When NOT to use it** — Scenarios where the pattern is a poor fit.

After the discussion, the README should describe the **scenario** used in the examples — explaining the conceptual demo (e.g., "Application Logger"), how it maps to the pattern, and how to run each language's entry point.

Each language's **entry-point file** should contain only:
- A brief header comment with the file's purpose and a reference to the README.
- **Language-specific notes** (e.g., idiomatic implementation choices, thread-safety considerations, alternative approaches in that language).

Supporting module files only need a brief header comment explaining their specific role.

## 6. Directory Structure
- Keep the directory structure intact: `Category / PatternName / Language / [Modular Files]`.
- Each pattern folder contains a shared `README.md` alongside the language subdirectories.
