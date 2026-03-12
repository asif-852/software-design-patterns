"""
replace_text_command.py — Concrete Command (Replace)

Encapsulates a "replace first occurrence of search with replacement"
operation. Stores the original search string so that undo() can
reverse the replacement.
"""

from command import Command
from text_document import TextDocument


# Concrete Command — Replace Text
class ReplaceTextCommand(Command):
    """Command that replaces a substring, storing state for undo."""

    def __init__(self, document: TextDocument, search: str, replacement: str) -> None:
        self._document = document
        self._search = search
        self._replacement = replacement
        self._was_executed: bool = False  # Whether a replacement actually occurred

    def execute(self) -> None:
        """Replace the search string with the replacement in the document."""
        self._was_executed = self._document.replace(self._search, self._replacement)

    def undo(self) -> None:
        """Reverse the replacement by swapping the strings back."""
        if self._was_executed:
            self._document.replace(self._replacement, self._search)

    def __str__(self) -> str:
        return f'Replace "{self._search}" with "{self._replacement}"'
