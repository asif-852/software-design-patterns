"""
amplifier.py
Subsystem — Audio amplifier with on/off and volume control.
Part of the Facade pattern demo (see README.md).
"""


class Amplifier:
    """The Amplifier subsystem."""

    def on(self) -> None:
        """Turn the amplifier on."""
        print("  Amplifier: Powering on.")

    def off(self) -> None:
        """Turn the amplifier off."""
        print("  Amplifier: Shutting down.")

    def set_volume(self, level: int) -> None:
        """Set the volume level."""
        print(f"  Amplifier: Setting volume to {level}.")
