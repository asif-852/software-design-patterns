/**
 * highResolutionImage.js
 * The Real Subject — Represents a high-resolution image that is expensive
 * to load from disk. The loading is simulated in the constructor.
 * Part of the Proxy pattern demo (see README.md).
 */

const { Image } = require("./image");

class HighResolutionImage extends Image {
  /**
   * @param {string} filename - The path/name of the image file to load.
   * Construction triggers the expensive disk-loading operation.
   */
  constructor(filename) {
    super();
    this.filename = filename;
    this._loadFromDisk();
  }

  /**
   * _loadFromDisk — Simulates the expensive operation of reading
   * a high-resolution image file from disk into memory.
   */
  _loadFromDisk() {
    console.log(`  [RealSubject] Loading high-res image from disk: "${this.filename}"`);
  }

  /**
   * display — Renders the already-loaded image.
   */
  display() {
    console.log(`  [RealSubject] Displaying high-res image: "${this.filename}"`);
  }
}

module.exports = { HighResolutionImage };
