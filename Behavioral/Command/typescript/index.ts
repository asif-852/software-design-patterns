/**
 * index.ts — Command Pattern Demo (TypeScript)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Command pattern.
 *
 * ▸ TYPESCRIPT-SPECIFIC NOTES
 *   - The ICommand interface provides compile-time enforcement of the
 *     execute() and undo() contracts, eliminating the need for runtime
 *     checks used in the JavaScript version.
 *   - Readonly modifiers on command fields prevent accidental mutation
 *     of the receiver reference and constructor parameters.
 *   - TypeScript's strict null checks ensure deletedText is handled
 *     safely in DeleteTextCommand's undo().
 *   - In production TS projects (e.g., VS Code extensions), commands
 *     are often registered with a typed command registry using string
 *     literal types or enums for command IDs.
 *
 * Run: npx tsx index.ts
 */

import { TextDocument } from "./TextDocument";
import { InsertTextCommand } from "./InsertTextCommand";
import { DeleteTextCommand } from "./DeleteTextCommand";
import { ReplaceTextCommand } from "./ReplaceTextCommand";
import { EditorInvoker } from "./EditorInvoker";

const doc = new TextDocument();
const editor = new EditorInvoker();

// ── Helper to display current document state ──
const showState = (label: string): void => {
  console.log(`  ${label}`);
  console.log(`  Document: "${doc.getContent()}"\n`);
};

// ── 1. Execute Commands ──
console.log("=== 1. Executing Commands ===\n");

const cmd1 = new InsertTextCommand(doc, 0, "Hello, World!");
editor.executeCommand(cmd1);
showState('→ Inserted "Hello, World!" at position 0');

const cmd2 = new InsertTextCommand(doc, 7, "Beautiful ");
editor.executeCommand(cmd2);
showState('→ Inserted "Beautiful " at position 7');

const cmd3 = new DeleteTextCommand(doc, 22, 1);
editor.executeCommand(cmd3);
showState('→ Deleted 1 character at position 22 (the "!")');

const cmd4 = new ReplaceTextCommand(doc, "Beautiful", "Wonderful");
editor.executeCommand(cmd4);
showState('→ Replaced "Beautiful" with "Wonderful"');

// ── 2. Undo Chain ──
console.log("=== 2. Undoing Commands (reverse order) ===\n");

editor.undo();
showState('↩ Undo: Replace → reverted to "Beautiful"');

editor.undo();
showState('↩ Undo: Delete → restored the "!"');

editor.undo();
showState('↩ Undo: Insert "Beautiful " → removed it');

editor.undo();
showState('↩ Undo: Insert "Hello, World!" → empty document');

// ── 3. Redo Chain ──
console.log("=== 3. Redoing Commands ===\n");

editor.redo();
showState('↪ Redo: Insert "Hello, World!"');

editor.redo();
showState('↪ Redo: Insert "Beautiful "');

editor.redo();
showState('↪ Redo: Delete the "!"');

editor.redo();
showState('↪ Redo: Replace "Beautiful" with "Wonderful"');

// ── 4. Command History ──
console.log("=== 4. Command History ===\n");

editor.getHistory().forEach((cmd, i) => {
  console.log(`  ${i + 1}. ${cmd}`);
});
console.log();
