/**
 * projector.ts
 * Subsystem — Video projector with on/off and widescreen mode.
 * Part of the Facade pattern demo (see README.md).
 */

export class Projector {
  // Turn the projector on
  on(): void {
    console.log("  Projector: Powering on.");
  }

  // Turn the projector off
  off(): void {
    console.log("  Projector: Shutting down.");
  }

  // Switch to widescreen mode
  setWideScreenMode(): void {
    console.log("  Projector: Setting widescreen mode (16:9).");
  }
}
