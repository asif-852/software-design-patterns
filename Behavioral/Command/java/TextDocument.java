/**
 * TextDocument.java — The Receiver
 *
 * Holds the document content and exposes low-level editing operations
 * (insert, delete, replace). Command objects call these methods to
 * carry out the actual work.
 */

// The Receiver
public class TextDocument {

    private StringBuilder content;

    public TextDocument() {
        this.content = new StringBuilder();
    }

    /**
     * Insert text at the given position.
     * @param position Zero-based index to insert at.
     * @param text     The text to insert.
     */
    public void insert(int position, String text) {
        content.insert(position, text);
    }

    /**
     * Delete a number of characters starting at the given position.
     * @param position Zero-based index to start deleting from.
     * @param length   Number of characters to delete.
     * @return The deleted text (for undo purposes).
     */
    public String delete(int position, int length) {
        String deleted = content.substring(position, position + length);
        content.delete(position, position + length);
        return deleted;
    }

    /**
     * Replace the first occurrence of a search string with a replacement.
     * @param search      The substring to find.
     * @param replacement The substring to replace it with.
     * @return True if a replacement was made.
     */
    public boolean replace(String search, String replacement) {
        int index = content.indexOf(search);
        if (index == -1) {
            return false;
        }
        content.replace(index, index + search.length(), replacement);
        return true;
    }

    /**
     * Get the current document content.
     * @return The document content as a String.
     */
    public String getContent() {
        return content.toString();
    }
}
