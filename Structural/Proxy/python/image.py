"""
image.py
The Subject — Defines the abstract interface that both the Real Subject
and the Proxy must implement.
Part of the Proxy pattern demo (see README.md).
"""

from abc import ABC, abstractmethod


class Image(ABC):
    """The Subject interface — all image types must implement display()."""

    @abstractmethod
    def display(self) -> None:
        """Renders the image to the screen."""
        ...
