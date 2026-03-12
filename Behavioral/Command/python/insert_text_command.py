"""
insert_text_command.py — Concrete Command (Insert)

Encapsulates an "insert text at position" operation. Stores the
position and text so that undo() can remove exactly what was inserted.
"""

from command import Command
from text_document import TextDocument


# Concrete Command — Insert Text
class InsertTextCommand(Command):
    """Command that inserts text at a specified position in the document."""

    def __init__(self, document: TextDocument, position: int, text: str) -> None:
        self._document = document
        self._position = position
        self._text = text

    def execute(self) -> None:
        """Insert the text into the document."""
        self._document.insert(self._position, self._text)

    def undo(self) -> None:
        """Remove the previously inserted text."""
        self._document.delete(self._position, len(self._text))

    def __str__(self) -> str:
        return f'Insert "{self._text}" at position {self._position}'
