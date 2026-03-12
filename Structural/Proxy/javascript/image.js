/**
 * image.js
 * The Subject — Defines the common interface that both the Real Subject
 * and the Proxy must implement.
 * Part of the Proxy pattern demo (see README.md).
 */

class Image {
  /**
   * display — Renders the image to the screen.
   * Both HighResolutionImage and ImageProxy implement this method.
   */
  display() {
    throw new Error("display() must be implemented by subclass");
  }
}

module.exports = { Image };
