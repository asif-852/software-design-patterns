"use strict";

/**
 * DeleteTextCommand.js — Concrete Command (Delete)
 *
 * Encapsulates a "delete N characters at position" operation. Stores
 * the deleted text so that undo() can re-insert it at the same position.
 */

const Command = require("./Command");

// Concrete Command — Delete Text
class DeleteTextCommand extends Command {
  /**
   * @param {import('./TextDocument')} document - The receiver.
   * @param {number} position - Zero-based position to start deleting.
   * @param {number} length - Number of characters to delete.
   */
  constructor(document, position, length) {
    super();
    this._document = document;
    this._position = position;
    this._length = length;
    /** @type {string|null} Stored for undo */
    this._deletedText = null;
  }

  /** Delete text from the document, storing what was removed. */
  execute() {
    this._deletedText = this._document.delete(this._position, this._length);
  }

  /** Re-insert the previously deleted text. */
  undo() {
    if (this._deletedText !== null) {
      this._document.insert(this._position, this._deletedText);
    }
  }

  toString() {
    const preview = this._deletedText ?? `${this._length} char(s)`;
    return `Delete "${preview}" at position ${this._position}`;
  }
}

module.exports = DeleteTextCommand;
