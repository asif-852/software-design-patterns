"use strict";

/**
 * EditorInvoker.js — The Invoker
 *
 * Manages command execution, undo, and redo. Maintains a history stack
 * of executed commands and a redo stack for commands that have been undone.
 * The invoker knows nothing about the specifics of any command.
 */

// The Invoker
class EditorInvoker {
  constructor() {
    /** @type {import('./Command')[]} Executed commands (undo stack) */
    this._history = [];
    /** @type {import('./Command')[]} Undone commands (redo stack) */
    this._redoStack = [];
  }

  /**
   * Execute a command and add it to the history.
   * Clears the redo stack (new action invalidates redo branch).
   * @param {import('./Command')} command
   */
  executeCommand(command) {
    command.execute();
    this._history.push(command);
    this._redoStack = []; // New action invalidates redo branch
  }

  /**
   * Undo the most recent command.
   * @returns {boolean} True if a command was undone.
   */
  undo() {
    if (this._history.length === 0) {
      console.log("  Nothing to undo.");
      return false;
    }
    const command = this._history.pop();
    command.undo();
    this._redoStack.push(command);
    return true;
  }

  /**
   * Redo the most recently undone command.
   * @returns {boolean} True if a command was redone.
   */
  redo() {
    if (this._redoStack.length === 0) {
      console.log("  Nothing to redo.");
      return false;
    }
    const command = this._redoStack.pop();
    command.execute();
    this._history.push(command);
    return true;
  }

  /**
   * Get a copy of the command history.
   * @returns {import('./Command')[]}
   */
  getHistory() {
    return [...this._history];
  }
}

module.exports = EditorInvoker;
