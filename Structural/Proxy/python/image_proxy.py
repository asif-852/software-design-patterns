"""
image_proxy.py
The Proxy — Acts as a stand-in for HighResolutionImage. Defers the
expensive image loading until display() is actually called, then caches
the real image for subsequent calls.
Part of the Proxy pattern demo (see README.md).
"""

from image import Image
from high_resolution_image import HighResolutionImage


class ImageProxy(Image):
    """The Proxy — defers creation of the real image until first display() call."""

    def __init__(self, filename: str) -> None:
        self._filename = filename
        # The Proxy holds a reference to the Real Subject (initially None)
        self._real_image: HighResolutionImage | None = None

    def display(self) -> None:
        """
        On first call, creates the real HighResolutionImage (triggering
        the expensive load). On subsequent calls, reuses the cached instance.
        """
        if self._real_image is None:
            print(f'  [Proxy] First access — creating real image for "{self._filename}"')
            self._real_image = HighResolutionImage(self._filename)
        else:
            print(f'  [Proxy] Using cached image for "{self._filename}"')

        # Delegate to the Real Subject
        self._real_image.display()
