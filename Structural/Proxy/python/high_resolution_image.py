"""
high_resolution_image.py
The Real Subject — Represents a high-resolution image that is expensive
to load from disk. The loading is simulated in the constructor.
Part of the Proxy pattern demo (see README.md).
"""

from image import Image


class HighResolutionImage(Image):
    """The Real Subject — loads image data from disk on creation."""

    def __init__(self, filename: str) -> None:
        self._filename = filename
        self._load_from_disk()

    def _load_from_disk(self) -> None:
        """Simulates the expensive operation of reading a high-res image file."""
        print(f'  [RealSubject] Loading high-res image from disk: "{self._filename}"')

    def display(self) -> None:
        """Renders the already-loaded image."""
        print(f'  [RealSubject] Displaying high-res image: "{self._filename}"')
