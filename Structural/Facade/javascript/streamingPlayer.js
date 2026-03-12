/**
 * streamingPlayer.js
 * Subsystem — Streaming media player with on/off, play, and stop.
 * Part of the Facade pattern demo (see README.md).
 */

class StreamingPlayer {
  // Turn the player on
  on() {
    console.log("  StreamingPlayer: Powering on.");
  }

  // Turn the player off
  off() {
    console.log("  StreamingPlayer: Shutting down.");
  }

  // Start playing a movie
  play(title) {
    console.log(`  StreamingPlayer: Playing "${title}".`);
  }

  // Stop the current movie
  stop() {
    console.log("  StreamingPlayer: Stopping playback.");
  }
}

module.exports = { StreamingPlayer };
