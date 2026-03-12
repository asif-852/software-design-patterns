"use strict";

/**
 * ReplaceTextCommand.js — Concrete Command (Replace)
 *
 * Encapsulates a "replace first occurrence of search with replacement"
 * operation. Stores the original search string so that undo() can
 * reverse the replacement.
 */

const Command = require("./Command");

// Concrete Command — Replace Text
class ReplaceTextCommand extends Command {
  /**
   * @param {import('./TextDocument')} document - The receiver.
   * @param {string} search - The substring to find.
   * @param {string} replacement - The substring to replace it with.
   */
  constructor(document, search, replacement) {
    super();
    this._document = document;
    this._search = search;
    this._replacement = replacement;
    /** @type {boolean} Whether a replacement actually occurred */
    this._wasExecuted = false;
  }

  /** Replace the search string with the replacement in the document. */
  execute() {
    this._wasExecuted = this._document.replace(this._search, this._replacement);
  }

  /** Reverse the replacement by swapping the strings back. */
  undo() {
    if (this._wasExecuted) {
      this._document.replace(this._replacement, this._search);
    }
  }

  toString() {
    return `Replace "${this._search}" with "${this._replacement}"`;
  }
}

module.exports = ReplaceTextCommand;
