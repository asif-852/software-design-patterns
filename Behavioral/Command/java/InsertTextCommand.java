/**
 * InsertTextCommand.java — Concrete Command (Insert)
 *
 * Encapsulates an "insert text at position" operation. Stores the
 * position and text so that undo() can remove exactly what was inserted.
 */

// Concrete Command — Insert Text
public class InsertTextCommand implements Command {

    private final TextDocument document;
    private final int position;
    private final String text;

    /**
     * @param document The receiver.
     * @param position Zero-based position to insert at.
     * @param text     The text to insert.
     */
    public InsertTextCommand(TextDocument document, int position, String text) {
        this.document = document;
        this.position = position;
        this.text = text;
    }

    /** Insert the text into the document. */
    @Override
    public void execute() {
        document.insert(position, text);
    }

    /** Remove the previously inserted text. */
    @Override
    public void undo() {
        document.delete(position, text.length());
    }

    @Override
    public String toString() {
        return "Insert \"" + text + "\" at position " + position;
    }
}
