/**
 * imageProxy.ts
 * The Proxy — Acts as a stand-in for HighResolutionImage. Defers the
 * expensive image loading until display() is actually called, then caches
 * the real image for subsequent calls.
 * Part of the Proxy pattern demo (see README.md).
 */

import { Image } from "./image";
import { HighResolutionImage } from "./highResolutionImage";

export class ImageProxy implements Image {
  private filename: string;

  // The Proxy holds a reference to the Real Subject (initially null)
  private realImage: HighResolutionImage | null = null;

  /**
   * @param filename - The path/name of the image file.
   * No loading happens here — the real image is created lazily.
   */
  constructor(filename: string) {
    this.filename = filename;
  }

  /**
   * display — On first call, creates the real HighResolutionImage
   * (triggering the expensive load). On subsequent calls, reuses
   * the cached instance.
   */
  display(): void {
    if (this.realImage === null) {
      console.log(`  [Proxy] First access — creating real image for "${this.filename}"`);
      this.realImage = new HighResolutionImage(this.filename);
    } else {
      console.log(`  [Proxy] Using cached image for "${this.filename}"`);
    }

    // Delegate to the Real Subject
    this.realImage.display();
  }
}
