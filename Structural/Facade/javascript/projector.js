/**
 * projector.js
 * Subsystem — Video projector with on/off and widescreen mode.
 * Part of the Facade pattern demo (see README.md).
 */

class Projector {
  // Turn the projector on
  on() {
    console.log("  Projector: Powering on.");
  }

  // Turn the projector off
  off() {
    console.log("  Projector: Shutting down.");
  }

  // Switch to widescreen mode
  setWideScreenMode() {
    console.log("  Projector: Setting widescreen mode (16:9).");
  }
}

module.exports = { Projector };
