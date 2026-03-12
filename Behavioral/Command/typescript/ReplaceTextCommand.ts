/**
 * ReplaceTextCommand.ts — Concrete Command (Replace)
 *
 * Encapsulates a "replace first occurrence of search with replacement"
 * operation. Stores the original search string so that undo() can
 * reverse the replacement.
 */

import { ICommand } from "./ICommand";
import { TextDocument } from "./TextDocument";

// Concrete Command — Replace Text
export class ReplaceTextCommand implements ICommand {
  private readonly document: TextDocument;
  private readonly search: string;
  private readonly replacement: string;
  private wasExecuted: boolean = false;

  constructor(document: TextDocument, search: string, replacement: string) {
    this.document = document;
    this.search = search;
    this.replacement = replacement;
  }

  /** Replace the search string with the replacement in the document. */
  execute(): void {
    this.wasExecuted = this.document.replace(this.search, this.replacement);
  }

  /** Reverse the replacement by swapping the strings back. */
  undo(): void {
    if (this.wasExecuted) {
      this.document.replace(this.replacement, this.search);
    }
  }

  toString(): string {
    return `Replace "${this.search}" with "${this.replacement}"`;
  }
}
