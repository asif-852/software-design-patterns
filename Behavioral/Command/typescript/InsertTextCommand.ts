/**
 * InsertTextCommand.ts — Concrete Command (Insert)
 *
 * Encapsulates an "insert text at position" operation. Stores the
 * position and text so that undo() can remove exactly what was inserted.
 */

import { ICommand } from "./ICommand";
import { TextDocument } from "./TextDocument";

// Concrete Command — Insert Text
export class InsertTextCommand implements ICommand {
  private readonly document: TextDocument;
  private readonly position: number;
  private readonly text: string;

  constructor(document: TextDocument, position: number, text: string) {
    this.document = document;
    this.position = position;
    this.text = text;
  }

  /** Insert the text into the document. */
  execute(): void {
    this.document.insert(this.position, this.text);
  }

  /** Remove the previously inserted text. */
  undo(): void {
    this.document.delete(this.position, this.text.length);
  }

  toString(): string {
    return `Insert "${this.text}" at position ${this.position}`;
  }
}
