"""
home_theater_facade.py
The Facade — Provides a simplified interface to the home theater subsystems.
Part of the Facade pattern demo (see README.md).
"""

from amplifier import Amplifier
from streaming_player import StreamingPlayer
from projector import Projector
from theater_lights import TheaterLights


class HomeTheaterFacade:
    """The Facade that orchestrates all home theater subsystems."""

    def __init__(
        self,
        amplifier: Amplifier,
        streaming_player: StreamingPlayer,
        projector: Projector,
        theater_lights: TheaterLights,
    ) -> None:
        # The Facade holds references to all subsystems
        self._amplifier = amplifier
        self._streaming_player = streaming_player
        self._projector = projector
        self._theater_lights = theater_lights

    def watch_movie(self, title: str) -> None:
        """Orchestrate all subsystems to start movie night.

        One simple call replaces a dozen individual subsystem calls.
        """
        print(f'\n>>> Getting ready to watch "{title}"...\n')
        self._theater_lights.dim(15)
        self._projector.on()
        self._projector.set_wide_screen_mode()
        self._amplifier.on()
        self._amplifier.set_volume(7)
        self._streaming_player.on()
        self._streaming_player.play(title)
        print("\n>>> Enjoy the movie!\n")

    def end_movie(self) -> None:
        """Orchestrate an orderly shutdown of all subsystems."""
        print("\n>>> Shutting down the home theater...\n")
        self._streaming_player.stop()
        self._streaming_player.off()
        self._amplifier.off()
        self._projector.off()
        self._theater_lights.on()
        print("\n>>> Home theater is off. Goodnight!\n")
