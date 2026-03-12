/**
 * image.ts
 * The Subject — Defines the common interface that both the Real Subject
 * and the Proxy must implement.
 * Part of the Proxy pattern demo (see README.md).
 */

// The Subject Interface
export interface Image {
  /** Renders the image to the screen. */
  display(): void;
}
