"""
main.py — Facade Pattern Demo: Home Media Center
Entry point for the Python implementation.
See README.md for the full pattern discussion.

Language-Specific Notes:
- Uses snake_case naming per PEP 8 conventions.
- Type hints are used on all subsystem and facade methods.
- Subsystem references in the Facade use the underscore-prefix convention
  for private attributes (e.g., self._amplifier).
- Run with: cd Structural/Facade/python && python main.py
"""

from amplifier import Amplifier
from streaming_player import StreamingPlayer
from projector import Projector
from theater_lights import TheaterLights
from home_theater_facade import HomeTheaterFacade

# --- Create the complex subsystems ---
amplifier = Amplifier()
player = StreamingPlayer()
projector = Projector()
lights = TheaterLights()

# --- Create the Facade that simplifies interaction ---
home_theater = HomeTheaterFacade(amplifier, player, projector, lights)

# --- Use the simplified interface ---
home_theater.watch_movie("Interstellar")
home_theater.end_movie()
