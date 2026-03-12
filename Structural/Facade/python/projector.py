"""
projector.py
Subsystem — Video projector with on/off and widescreen mode.
Part of the Facade pattern demo (see README.md).
"""


class Projector:
    """The Projector subsystem."""

    def on(self) -> None:
        """Turn the projector on."""
        print("  Projector: Powering on.")

    def off(self) -> None:
        """Turn the projector off."""
        print("  Projector: Shutting down.")

    def set_wide_screen_mode(self) -> None:
        """Switch to widescreen mode."""
        print("  Projector: Setting widescreen mode (16:9).")
