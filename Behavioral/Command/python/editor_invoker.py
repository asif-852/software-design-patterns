"""
editor_invoker.py — The Invoker

Manages command execution, undo, and redo. Maintains a history stack
of executed commands and a redo stack for commands that have been undone.
The invoker knows nothing about the specifics of any command.
"""

from typing import List

from command import Command


# The Invoker
class EditorInvoker:
    """Invoker that manages command history with undo/redo support."""

    def __init__(self) -> None:
        self._history: List[Command] = []
        self._redo_stack: List[Command] = []

    def execute_command(self, command: Command) -> None:
        """
        Execute a command and add it to the history.
        Clears the redo stack (new action invalidates redo branch).
        """
        command.execute()
        self._history.append(command)
        self._redo_stack.clear()  # New action invalidates redo branch

    def undo(self) -> bool:
        """Undo the most recent command. Returns True if a command was undone."""
        if not self._history:
            print("  Nothing to undo.")
            return False
        command = self._history.pop()
        command.undo()
        self._redo_stack.append(command)
        return True

    def redo(self) -> bool:
        """Redo the most recently undone command. Returns True if a command was redone."""
        if not self._redo_stack:
            print("  Nothing to redo.")
            return False
        command = self._redo_stack.pop()
        command.execute()
        self._history.append(command)
        return True

    @property
    def history(self) -> List[Command]:
        """Get a copy of the command history."""
        return list(self._history)
