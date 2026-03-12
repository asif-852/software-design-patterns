/**
 * ReplaceTextCommand.java — Concrete Command (Replace)
 *
 * Encapsulates a "replace first occurrence of search with replacement"
 * operation. Stores the original search string so that undo() can
 * reverse the replacement.
 */

// Concrete Command — Replace Text
public class ReplaceTextCommand implements Command {

    private final TextDocument document;
    private final String search;
    private final String replacement;
    private boolean wasExecuted;  // Whether a replacement actually occurred

    /**
     * @param document    The receiver.
     * @param search      The substring to find.
     * @param replacement The substring to replace it with.
     */
    public ReplaceTextCommand(TextDocument document, String search, String replacement) {
        this.document = document;
        this.search = search;
        this.replacement = replacement;
        this.wasExecuted = false;
    }

    /** Replace the search string with the replacement in the document. */
    @Override
    public void execute() {
        wasExecuted = document.replace(search, replacement);
    }

    /** Reverse the replacement by swapping the strings back. */
    @Override
    public void undo() {
        if (wasExecuted) {
            document.replace(replacement, search);
        }
    }

    @Override
    public String toString() {
        return "Replace \"" + search + "\" with \"" + replacement + "\"";
    }
}
