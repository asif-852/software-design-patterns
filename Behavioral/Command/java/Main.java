/**
 * Main.java — Command Pattern Demo (Java)
 *
 * See the pattern-level README.md for the full discussion on philosophy,
 * use cases, pros/cons, and when NOT to use the Command pattern.
 *
 * ▸ JAVA-SPECIFIC NOTES
 *   - The Command interface provides compile-time enforcement of execute()
 *     and undo() contracts, leveraging Java's strict type system.
 *   - Fields in concrete commands are declared 'final' where possible,
 *     making command objects partially immutable after construction.
 *   - StringBuilder is used in TextDocument for efficient string mutation,
 *     which is the idiomatic Java choice over String concatenation.
 *   - In production Java projects (e.g., Eclipse IDE, IntelliJ IDEA),
 *     the command pattern is often combined with the Memento pattern
 *     for more complex undo state, and commands are registered in a
 *     command registry (similar to Eclipse's ICommandService).
 *   - Java's java.util.function package offers functional alternatives
 *     (Consumer, Supplier, Runnable) for simple command scenarios,
 *     but the full Command pattern is preferred when undo is required.
 *
 * Run: javac *.java && java Main
 */

import java.util.List;

public class Main {

    /** Helper to display current document state. */
    private static void showState(TextDocument doc, String label) {
        System.out.println("  " + label);
        System.out.println("  Document: \"" + doc.getContent() + "\"\n");
    }

    public static void main(String[] args) {
        TextDocument doc = new TextDocument();
        EditorInvoker editor = new EditorInvoker();

        // ── 1. Execute Commands ──
        System.out.println("=== 1. Executing Commands ===\n");

        Command cmd1 = new InsertTextCommand(doc, 0, "Hello, World!");
        editor.executeCommand(cmd1);
        showState(doc, "→ Inserted \"Hello, World!\" at position 0");

        Command cmd2 = new InsertTextCommand(doc, 7, "Beautiful ");
        editor.executeCommand(cmd2);
        showState(doc, "→ Inserted \"Beautiful \" at position 7");

        Command cmd3 = new DeleteTextCommand(doc, 22, 1);
        editor.executeCommand(cmd3);
        showState(doc, "→ Deleted 1 character at position 22 (the \"!\")");

        Command cmd4 = new ReplaceTextCommand(doc, "Beautiful", "Wonderful");
        editor.executeCommand(cmd4);
        showState(doc, "→ Replaced \"Beautiful\" with \"Wonderful\"");

        // ── 2. Undo Chain ──
        System.out.println("=== 2. Undoing Commands (reverse order) ===\n");

        editor.undo();
        showState(doc, "↩ Undo: Replace → reverted to \"Beautiful\"");

        editor.undo();
        showState(doc, "↩ Undo: Delete → restored the \"!\"");

        editor.undo();
        showState(doc, "↩ Undo: Insert \"Beautiful \" → removed it");

        editor.undo();
        showState(doc, "↩ Undo: Insert \"Hello, World!\" → empty document");

        // ── 3. Redo Chain ──
        System.out.println("=== 3. Redoing Commands ===\n");

        editor.redo();
        showState(doc, "↪ Redo: Insert \"Hello, World!\"");

        editor.redo();
        showState(doc, "↪ Redo: Insert \"Beautiful \"");

        editor.redo();
        showState(doc, "↪ Redo: Delete the \"!\"");

        editor.redo();
        showState(doc, "↪ Redo: Replace \"Beautiful\" with \"Wonderful\"");

        // ── 4. Command History ──
        System.out.println("=== 4. Command History ===\n");

        List<Command> history = editor.getHistory();
        for (int i = 0; i < history.size(); i++) {
            System.out.println("  " + (i + 1) + ". " + history.get(i));
        }
        System.out.println();
    }
}
