"""
delete_text_command.py — Concrete Command (Delete)

Encapsulates a "delete N characters at position" operation. Stores the
deleted text so that undo() can re-insert it at the same position.
"""

from typing import Optional

from command import Command
from text_document import TextDocument


# Concrete Command — Delete Text
class DeleteTextCommand(Command):
    """Command that deletes a range of text, storing it for undo."""

    def __init__(self, document: TextDocument, position: int, length: int) -> None:
        self._document = document
        self._position = position
        self._length = length
        self._deleted_text: Optional[str] = None  # Stored for undo

    def execute(self) -> None:
        """Delete text from the document, storing what was removed."""
        self._deleted_text = self._document.delete(self._position, self._length)

    def undo(self) -> None:
        """Re-insert the previously deleted text."""
        if self._deleted_text is not None:
            self._document.insert(self._position, self._deleted_text)

    def __str__(self) -> str:
        preview = self._deleted_text if self._deleted_text is not None else f"{self._length} char(s)"
        return f'Delete "{preview}" at position {self._position}'
