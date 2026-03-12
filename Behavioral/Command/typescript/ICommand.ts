/**
 * ICommand.ts — The Command Interface
 *
 * Defines the contract that all concrete command classes must implement.
 * TypeScript interfaces provide compile-time enforcement of this contract.
 */

// The Command Interface
export interface ICommand {
  /** Execute the command's action on the receiver. */
  execute(): void;

  /** Reverse the command's action, restoring previous state. */
  undo(): void;

  /** Return a human-readable description of this command. */
  toString(): string;
}
