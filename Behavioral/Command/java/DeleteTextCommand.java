/**
 * DeleteTextCommand.java — Concrete Command (Delete)
 *
 * Encapsulates a "delete N characters at position" operation. Stores
 * the deleted text so that undo() can re-insert it at the same position.
 */

// Concrete Command — Delete Text
public class DeleteTextCommand implements Command {

    private final TextDocument document;
    private final int position;
    private final int length;
    private String deletedText;  // Stored for undo

    /**
     * @param document The receiver.
     * @param position Zero-based position to start deleting.
     * @param length   Number of characters to delete.
     */
    public DeleteTextCommand(TextDocument document, int position, int length) {
        this.document = document;
        this.position = position;
        this.length = length;
        this.deletedText = null;
    }

    /** Delete text from the document, storing what was removed. */
    @Override
    public void execute() {
        deletedText = document.delete(position, length);
    }

    /** Re-insert the previously deleted text. */
    @Override
    public void undo() {
        if (deletedText != null) {
            document.insert(position, deletedText);
        }
    }

    @Override
    public String toString() {
        String preview = (deletedText != null) ? deletedText : length + " char(s)";
        return "Delete \"" + preview + "\" at position " + position;
    }
}
