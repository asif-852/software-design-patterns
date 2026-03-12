/**
 * amplifier.ts
 * Subsystem — Audio amplifier with on/off and volume control.
 * Part of the Facade pattern demo (see README.md).
 */

export class Amplifier {
  // Turn the amplifier on
  on(): void {
    console.log("  Amplifier: Powering on.");
  }

  // Turn the amplifier off
  off(): void {
    console.log("  Amplifier: Shutting down.");
  }

  // Set the volume level
  setVolume(level: number): void {
    console.log(`  Amplifier: Setting volume to ${level}.`);
  }
}
