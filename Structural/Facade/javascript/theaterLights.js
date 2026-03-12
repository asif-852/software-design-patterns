/**
 * theaterLights.js
 * Subsystem — Ambient theater lighting with on/off and dimming.
 * Part of the Facade pattern demo (see README.md).
 */

class TheaterLights {
  // Turn the lights on (full brightness)
  on() {
    console.log("  TheaterLights: Lights on (full brightness).");
  }

  // Turn the lights off
  off() {
    console.log("  TheaterLights: Lights off.");
  }

  // Dim the lights to a specific level (0–100)
  dim(level) {
    console.log(`  TheaterLights: Dimming to ${level}%.`);
  }
}

module.exports = { TheaterLights };
