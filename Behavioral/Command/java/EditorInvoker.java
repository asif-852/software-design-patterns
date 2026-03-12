import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * EditorInvoker.java — The Invoker
 *
 * Manages command execution, undo, and redo. Maintains a history stack
 * of executed commands and a redo stack for commands that have been undone.
 * The invoker knows nothing about the specifics of any command.
 */

// The Invoker
public class EditorInvoker {

    private final List<Command> history;
    private final List<Command> redoStack;

    public EditorInvoker() {
        this.history = new ArrayList<>();
        this.redoStack = new ArrayList<>();
    }

    /**
     * Execute a command and add it to the history.
     * Clears the redo stack (new action invalidates redo branch).
     */
    public void executeCommand(Command command) {
        command.execute();
        history.add(command);
        redoStack.clear();  // New action invalidates redo branch
    }

    /**
     * Undo the most recent command.
     * @return True if a command was undone.
     */
    public boolean undo() {
        if (history.isEmpty()) {
            System.out.println("  Nothing to undo.");
            return false;
        }
        Command command = history.remove(history.size() - 1);
        command.undo();
        redoStack.add(command);
        return true;
    }

    /**
     * Redo the most recently undone command.
     * @return True if a command was redone.
     */
    public boolean redo() {
        if (redoStack.isEmpty()) {
            System.out.println("  Nothing to redo.");
            return false;
        }
        Command command = redoStack.remove(redoStack.size() - 1);
        command.execute();
        history.add(command);
        return true;
    }

    /**
     * Get an unmodifiable copy of the command history.
     * @return The command history list.
     */
    public List<Command> getHistory() {
        return Collections.unmodifiableList(new ArrayList<>(history));
    }
}
