"""
text_document.py — The Receiver

Holds the document content and exposes low-level editing operations
(insert, delete, replace). Command objects call these methods to carry
out the actual work.
"""

from typing import Optional


# The Receiver
class TextDocument:
    """Represents a text document with basic editing capabilities."""

    def __init__(self) -> None:
        self._content: str = ""

    def insert(self, position: int, text: str) -> None:
        """Insert text at the given zero-based position."""
        self._content = self._content[:position] + text + self._content[position:]

    def delete(self, position: int, length: int) -> str:
        """
        Delete a number of characters starting at the given position.
        Returns the deleted text (for undo purposes).
        """
        deleted = self._content[position:position + length]
        self._content = self._content[:position] + self._content[position + length:]
        return deleted

    def replace(self, search: str, replacement: str) -> bool:
        """
        Replace the first occurrence of a search string with a replacement.
        Returns True if a replacement was made.
        """
        index = self._content.find(search)
        if index == -1:
            return False

        self._content = (
            self._content[:index] + replacement + self._content[index + len(search):]
        )
        return True

    @property
    def content(self) -> str:
        """Get the current document content."""
        return self._content
