/**
 * EditorInvoker.ts — The Invoker
 *
 * Manages command execution, undo, and redo. Maintains a history stack
 * of executed commands and a redo stack for commands that have been undone.
 * The invoker knows nothing about the specifics of any command.
 */

import { ICommand } from "./ICommand";

// The Invoker
export class EditorInvoker {
  private history: ICommand[] = [];
  private redoStack: ICommand[] = [];

  /**
   * Execute a command and add it to the history.
   * Clears the redo stack (new action invalidates redo branch).
   */
  executeCommand(command: ICommand): void {
    command.execute();
    this.history.push(command);
    this.redoStack = []; // New action invalidates redo branch
  }

  /** Undo the most recent command. Returns true if a command was undone. */
  undo(): boolean {
    if (this.history.length === 0) {
      console.log("  Nothing to undo.");
      return false;
    }
    const command = this.history.pop()!;
    command.undo();
    this.redoStack.push(command);
    return true;
  }

  /** Redo the most recently undone command. Returns true if a command was redone. */
  redo(): boolean {
    if (this.redoStack.length === 0) {
      console.log("  Nothing to redo.");
      return false;
    }
    const command = this.redoStack.pop()!;
    command.execute();
    this.history.push(command);
    return true;
  }

  /** Get a copy of the command history. */
  getHistory(): ICommand[] {
    return [...this.history];
  }
}
