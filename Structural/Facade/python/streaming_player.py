"""
streaming_player.py
Subsystem — Streaming media player with on/off, play, and stop.
Part of the Facade pattern demo (see README.md).
"""


class StreamingPlayer:
    """The StreamingPlayer subsystem."""

    def on(self) -> None:
        """Turn the player on."""
        print("  StreamingPlayer: Powering on.")

    def off(self) -> None:
        """Turn the player off."""
        print("  StreamingPlayer: Shutting down.")

    def play(self, title: str) -> None:
        """Start playing a movie."""
        print(f'  StreamingPlayer: Playing "{title}".')

    def stop(self) -> None:
        """Stop the current movie."""
        print("  StreamingPlayer: Stopping playback.")
