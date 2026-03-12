/**
 * DeleteTextCommand.ts — Concrete Command (Delete)
 *
 * Encapsulates a "delete N characters at position" operation. Stores
 * the deleted text so that undo() can re-insert it at the same position.
 */

import { ICommand } from "./ICommand";
import { TextDocument } from "./TextDocument";

// Concrete Command — Delete Text
export class DeleteTextCommand implements ICommand {
  private readonly document: TextDocument;
  private readonly position: number;
  private readonly length: number;
  private deletedText: string | null = null;

  constructor(document: TextDocument, position: number, length: number) {
    this.document = document;
    this.position = position;
    this.length = length;
  }

  /** Delete text from the document, storing what was removed. */
  execute(): void {
    this.deletedText = this.document.delete(this.position, this.length);
  }

  /** Re-insert the previously deleted text. */
  undo(): void {
    if (this.deletedText !== null) {
      this.document.insert(this.position, this.deletedText);
    }
  }

  toString(): string {
    const preview = this.deletedText ?? `${this.length} char(s)`;
    return `Delete "${preview}" at position ${this.position}`;
  }
}
