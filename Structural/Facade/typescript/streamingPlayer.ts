/**
 * streamingPlayer.ts
 * Subsystem — Streaming media player with on/off, play, and stop.
 * Part of the Facade pattern demo (see README.md).
 */

export class StreamingPlayer {
  // Turn the player on
  on(): void {
    console.log("  StreamingPlayer: Powering on.");
  }

  // Turn the player off
  off(): void {
    console.log("  StreamingPlayer: Shutting down.");
  }

  // Start playing a movie
  play(title: string): void {
    console.log(`  StreamingPlayer: Playing "${title}".`);
  }

  // Stop the current movie
  stop(): void {
    console.log("  StreamingPlayer: Stopping playback.");
  }
}
