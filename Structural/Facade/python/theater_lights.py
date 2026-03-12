"""
theater_lights.py
Subsystem — Ambient theater lighting with on/off and dimming.
Part of the Facade pattern demo (see README.md).
"""


class TheaterLights:
    """The TheaterLights subsystem."""

    def on(self) -> None:
        """Turn the lights on (full brightness)."""
        print("  TheaterLights: Lights on (full brightness).")

    def off(self) -> None:
        """Turn the lights off."""
        print("  TheaterLights: Lights off.")

    def dim(self, level: int) -> None:
        """Dim the lights to a specific level (0-100)."""
        print(f"  TheaterLights: Dimming to {level}%.")
