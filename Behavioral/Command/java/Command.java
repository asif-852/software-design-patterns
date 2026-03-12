/**
 * Command.java — The Command Interface
 *
 * Defines the contract that all concrete command classes must implement.
 * Java interfaces provide compile-time enforcement of this contract.
 */

// The Command Interface
public interface Command {

    /** Execute the command's action on the receiver. */
    void execute();

    /** Reverse the command's action, restoring previous state. */
    void undo();

    /** Return a human-readable description of this command. */
    String toString();
}
