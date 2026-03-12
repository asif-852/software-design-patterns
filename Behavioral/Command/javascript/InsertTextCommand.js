"use strict";

/**
 * InsertTextCommand.js — Concrete Command (Insert)
 *
 * Encapsulates an "insert text at position" operation. Stores the
 * position and text so that undo() can remove exactly what was inserted.
 */

const Command = require("./Command");

// Concrete Command — Insert Text
class InsertTextCommand extends Command {
  /**
   * @param {import('./TextDocument')} document - The receiver.
   * @param {number} position - Zero-based position to insert at.
   * @param {string} text - The text to insert.
   */
  constructor(document, position, text) {
    super();
    this._document = document;
    this._position = position;
    this._text = text;
  }

  /** Insert the text into the document. */
  execute() {
    this._document.insert(this._position, this._text);
  }

  /** Remove the previously inserted text. */
  undo() {
    this._document.delete(this._position, this._text.length);
  }

  toString() {
    return `Insert "${this._text}" at position ${this._position}`;
  }
}

module.exports = InsertTextCommand;
