"use strict";

/**
 * Command.js — The Command Interface
 *
 * Defines the contract that all concrete command classes must follow.
 * In JavaScript, this is enforced at runtime by throwing an error from
 * the base class methods.
 */

// The Command Interface
class Command {
  /**
   * Execute the command's action on the receiver.
   */
  execute() {
    throw new Error("execute() must be implemented by a concrete command");
  }

  /**
   * Reverse the command's action, restoring previous state.
   */
  undo() {
    throw new Error("undo() must be implemented by a concrete command");
  }

  /**
   * Return a human-readable description of this command.
   * @returns {string}
   */
  toString() {
    return "Command";
  }
}

module.exports = Command;
