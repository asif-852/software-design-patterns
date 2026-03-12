"use strict";

/**
 * index.js — Command Pattern Demo (JavaScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Command pattern.
 *
 * ▸ JAVASCRIPT-SPECIFIC NOTES
 *   - JavaScript lacks interfaces, so the base Command class uses
 *     thrown Errors in execute() and undo() to enforce the contract
 *     at runtime.
 *   - An alternative JS approach is to represent commands as plain
 *     objects with execute/undo function properties, leveraging
 *     closures to capture receiver state — idiomatic for simple cases.
 *   - ES2015+ classes are used here for clarity and to align with the
 *     pattern's OOP formulation across all four languages.
 *   - In production Node.js editors (e.g., VS Code's extension API),
 *     commands are typically registered in a command registry and
 *     invoked by string ID, with DI providing the receiver context.
 *
 * Run: node index.js
 */

const TextDocument = require("./TextDocument");
const InsertTextCommand = require("./InsertTextCommand");
const DeleteTextCommand = require("./DeleteTextCommand");
const ReplaceTextCommand = require("./ReplaceTextCommand");
const EditorInvoker = require("./EditorInvoker");

const doc = new TextDocument();
const editor = new EditorInvoker();

// ── Helper to display current document state ──
const showState = (label) => {
  console.log(`  ${label}`);
  console.log(`  Document: "${doc.getContent()}"\n`);
};

// ── 1. Execute Commands ──
console.log("=== 1. Executing Commands ===\n");

const cmd1 = new InsertTextCommand(doc, 0, "Hello, World!");
editor.executeCommand(cmd1);
showState("→ Inserted \"Hello, World!\" at position 0");

const cmd2 = new InsertTextCommand(doc, 7, "Beautiful ");
editor.executeCommand(cmd2);
showState("→ Inserted \"Beautiful \" at position 7");

const cmd3 = new DeleteTextCommand(doc, 22, 1);
editor.executeCommand(cmd3);
showState("→ Deleted 1 character at position 22 (the \"!\")");

const cmd4 = new ReplaceTextCommand(doc, "Beautiful", "Wonderful");
editor.executeCommand(cmd4);
showState("→ Replaced \"Beautiful\" with \"Wonderful\"");

// ── 2. Undo Chain ──
console.log("=== 2. Undoing Commands (reverse order) ===\n");

editor.undo();
showState("↩ Undo: Replace → reverted to \"Beautiful\"");

editor.undo();
showState("↩ Undo: Delete → restored the \"!\"");

editor.undo();
showState("↩ Undo: Insert \"Beautiful \" → removed it");

editor.undo();
showState("↩ Undo: Insert \"Hello, World!\" → empty document");

// ── 3. Redo Chain ──
console.log("=== 3. Redoing Commands ===\n");

editor.redo();
showState("↪ Redo: Insert \"Hello, World!\"");

editor.redo();
showState("↪ Redo: Insert \"Beautiful \"");

editor.redo();
showState("↪ Redo: Delete the \"!\"");

editor.redo();
showState("↪ Redo: Replace \"Beautiful\" with \"Wonderful\"");

// ── 4. Command History ──
console.log("=== 4. Command History ===\n");

editor.getHistory().forEach((cmd, i) => {
  console.log(`  ${i + 1}. ${cmd}`);
});
console.log();
