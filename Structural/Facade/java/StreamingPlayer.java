/**
 * StreamingPlayer.java
 * Subsystem — Streaming media player with on/off, play, and stop.
 * Part of the Facade pattern demo (see README.md).
 */

public class StreamingPlayer {

    /** Turn the player on. */
    public void on() {
        System.out.println("  StreamingPlayer: Powering on.");
    }

    /** Turn the player off. */
    public void off() {
        System.out.println("  StreamingPlayer: Shutting down.");
    }

    /** Start playing a movie. */
    public void play(String title) {
        System.out.println("  StreamingPlayer: Playing \"" + title + "\".");
    }

    /** Stop the current movie. */
    public void stop() {
        System.out.println("  StreamingPlayer: Stopping playback.");
    }
}
