"""
command.py — The Command Interface

Defines the abstract contract that all concrete command classes must follow.
Uses Python's ABC (Abstract Base Class) to enforce implementation of
execute() and undo() in subclasses.
"""

from abc import ABC, abstractmethod


# The Command Interface
class Command(ABC):
    """Abstract base class for all commands in the text editor."""

    @abstractmethod
    def execute(self) -> None:
        """Execute the command's action on the receiver."""
        ...

    @abstractmethod
    def undo(self) -> None:
        """Reverse the command's action, restoring previous state."""
        ...

    @abstractmethod
    def __str__(self) -> str:
        """Return a human-readable description of this command."""
        ...
