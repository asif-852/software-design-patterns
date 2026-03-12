/**
 * TextDocument.ts — The Receiver
 *
 * Holds the document content and exposes low-level editing operations
 * (insert, delete, replace). Command objects call these methods to
 * carry out the actual work.
 */

// The Receiver
export class TextDocument {
  private content: string = "";

  /**
   * Insert text at the given position.
   * @param position - Zero-based index to insert at.
   * @param text - The text to insert.
   */
  insert(position: number, text: string): void {
    const before = this.content.slice(0, position);
    const after = this.content.slice(position);
    this.content = before + text + after;
  }

  /**
   * Delete a number of characters starting at the given position.
   * @param position - Zero-based index to start deleting from.
   * @param length - Number of characters to delete.
   * @returns The deleted text (for undo purposes).
   */
  delete(position: number, length: number): string {
    const deleted = this.content.slice(position, position + length);
    const before = this.content.slice(0, position);
    const after = this.content.slice(position + length);
    this.content = before + after;
    return deleted;
  }

  /**
   * Replace the first occurrence of a search string with a replacement.
   * @param search - The substring to find.
   * @param replacement - The substring to replace it with.
   * @returns True if a replacement was made.
   */
  replace(search: string, replacement: string): boolean {
    const index = this.content.indexOf(search);
    if (index === -1) return false;

    const before = this.content.slice(0, index);
    const after = this.content.slice(index + search.length);
    this.content = before + replacement + after;
    return true;
  }

  /** Get the current document content. */
  getContent(): string {
    return this.content;
  }
}
