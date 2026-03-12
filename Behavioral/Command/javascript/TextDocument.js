"use strict";

/**
 * TextDocument.js — The Receiver
 *
 * Holds the document content and exposes low-level editing operations
 * (insert, delete, replace). The Command objects call these methods
 * to carry out the actual work.
 */

// The Receiver
class TextDocument {
  constructor() {
    /** @type {string} */
    this._content = "";
  }

  /**
   * Insert text at the given position.
   * @param {number} position - Zero-based index to insert at.
   * @param {string} text - The text to insert.
   */
  insert(position, text) {
    const before = this._content.slice(0, position);
    const after = this._content.slice(position);
    this._content = before + text + after;
  }

  /**
   * Delete a number of characters starting at the given position.
   * @param {number} position - Zero-based index to start deleting from.
   * @param {number} length - Number of characters to delete.
   * @returns {string} The deleted text (for undo purposes).
   */
  delete(position, length) {
    const deleted = this._content.slice(position, position + length);
    const before = this._content.slice(0, position);
    const after = this._content.slice(position + length);
    this._content = before + after;
    return deleted;
  }

  /**
   * Replace the first occurrence of a search string with a replacement.
   * @param {string} search - The substring to find.
   * @param {string} replacement - The substring to replace it with.
   * @returns {boolean} True if a replacement was made.
   */
  replace(search, replacement) {
    const index = this._content.indexOf(search);
    if (index === -1) return false;

    const before = this._content.slice(0, index);
    const after = this._content.slice(index + search.length);
    this._content = before + replacement + after;
    return true;
  }

  /**
   * Get the current document content.
   * @returns {string}
   */
  getContent() {
    return this._content;
  }
}

module.exports = TextDocument;
