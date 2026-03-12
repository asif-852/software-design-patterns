/**
 * highResolutionImage.ts
 * The Real Subject — Represents a high-resolution image that is expensive
 * to load from disk. The loading is simulated in the constructor.
 * Part of the Proxy pattern demo (see README.md).
 */

import { Image } from "./image";

export class HighResolutionImage implements Image {
  private filename: string;

  /**
   * Construction triggers the expensive disk-loading operation.
   * @param filename - The path/name of the image file to load.
   */
  constructor(filename: string) {
    this.filename = filename;
    this.loadFromDisk();
  }

  /**
   * loadFromDisk — Simulates the expensive operation of reading
   * a high-resolution image file from disk into memory.
   */
  private loadFromDisk(): void {
    console.log(`  [RealSubject] Loading high-res image from disk: "${this.filename}"`);
  }

  /**
   * display — Renders the already-loaded image.
   */
  display(): void {
    console.log(`  [RealSubject] Displaying high-res image: "${this.filename}"`);
  }
}
