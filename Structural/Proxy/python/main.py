"""
main.py — Proxy Pattern Demo: Image Gallery with Lazy Loading
Entry point for the Python implementation.
See README.md for the full pattern discussion.

Language-Specific Notes:
- Uses Python's ABC (Abstract Base Class) module for the Subject interface,
  enforcing that subclasses implement display().
- Type hints (str, None, | None) are used throughout for clarity.
- The Proxy uses Python's idiomatic `if self._x is None` check for lazy init.
- No external dependencies are required.
"""

from image_proxy import ImageProxy

# --- Create a list of proxied images (no loading happens yet) ---
print("=== Creating image proxies (no loading yet) ===\n")

gallery = [
    ImageProxy("sunset_4k.png"),
    ImageProxy("mountain_panorama.png"),
    ImageProxy("city_skyline_8k.png"),
]

print("Gallery created with 3 images. No disk I/O has occurred.\n")

# --- First display: triggers lazy loading ---
print("=== First display — triggers lazy loading ===\n")

for image in gallery:
    image.display()
    print()

# --- Second display: uses cached images ---
print("=== Second display — uses cached images (no reload) ===\n")

for image in gallery:
    image.display()
    print()
