"""
main.py — Command Pattern Demo (Python)

See the pattern-level README.md for the full discussion on philosophy,
use cases, pros/cons, and when NOT to use the Command pattern.

▸ PYTHON-SPECIFIC NOTES
  - Python's ABC (Abstract Base Class) enforces the Command interface
    at instantiation time — attempting to create an instance of a class
    that doesn't implement execute() or undo() raises TypeError.
  - The @property decorator provides Pythonic access to document content
    (doc.content instead of doc.getContent()).
  - An alternative Python approach is to use closures or functools.partial
    to create lightweight command objects without full class hierarchies.
  - In production Python projects (e.g., Django management commands,
    Click CLI tools), the command pattern is often combined with
    decorators for registration and argument parsing.

Run: python main.py
"""

from text_document import TextDocument
from insert_text_command import InsertTextCommand
from delete_text_command import DeleteTextCommand
from replace_text_command import ReplaceTextCommand
from editor_invoker import EditorInvoker


def show_state(doc: TextDocument, label: str) -> None:
    """Helper to display current document state."""
    print(f"  {label}")
    print(f'  Document: "{doc.content}"\n')


def main() -> None:
    doc = TextDocument()
    editor = EditorInvoker()

    # ── 1. Execute Commands ──
    print("=== 1. Executing Commands ===\n")

    cmd1 = InsertTextCommand(doc, 0, "Hello, World!")
    editor.execute_command(cmd1)
    show_state(doc, '→ Inserted "Hello, World!" at position 0')

    cmd2 = InsertTextCommand(doc, 7, "Beautiful ")
    editor.execute_command(cmd2)
    show_state(doc, '→ Inserted "Beautiful " at position 7')

    cmd3 = DeleteTextCommand(doc, 22, 1)
    editor.execute_command(cmd3)
    show_state(doc, '→ Deleted 1 character at position 22 (the "!")')

    cmd4 = ReplaceTextCommand(doc, "Beautiful", "Wonderful")
    editor.execute_command(cmd4)
    show_state(doc, '→ Replaced "Beautiful" with "Wonderful"')

    # ── 2. Undo Chain ──
    print("=== 2. Undoing Commands (reverse order) ===\n")

    editor.undo()
    show_state(doc, '↩ Undo: Replace → reverted to "Beautiful"')

    editor.undo()
    show_state(doc, '↩ Undo: Delete → restored the "!"')

    editor.undo()
    show_state(doc, '↩ Undo: Insert "Beautiful " → removed it')

    editor.undo()
    show_state(doc, '↩ Undo: Insert "Hello, World!" → empty document')

    # ── 3. Redo Chain ──
    print("=== 3. Redoing Commands ===\n")

    editor.redo()
    show_state(doc, '↪ Redo: Insert "Hello, World!"')

    editor.redo()
    show_state(doc, '↪ Redo: Insert "Beautiful "')

    editor.redo()
    show_state(doc, '↪ Redo: Delete the "!"')

    editor.redo()
    show_state(doc, '↪ Redo: Replace "Beautiful" with "Wonderful"')

    # ── 4. Command History ──
    print("=== 4. Command History ===\n")

    for i, cmd in enumerate(editor.history, start=1):
        print(f"  {i}. {cmd}")
    print()


if __name__ == "__main__":
    main()
