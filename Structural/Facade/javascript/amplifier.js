/**
 * amplifier.js
 * Subsystem — Audio amplifier with on/off and volume control.
 * Part of the Facade pattern demo (see README.md).
 */

class Amplifier {
  // Turn the amplifier on
  on() {
    console.log("  Amplifier: Powering on.");
  }

  // Turn the amplifier off
  off() {
    console.log("  Amplifier: Shutting down.");
  }

  // Set the volume level
  setVolume(level) {
    console.log(`  Amplifier: Setting volume to ${level}.`);
  }
}

module.exports = { Amplifier };
