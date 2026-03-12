"""
logger.py — The Singleton Class

This module defines the Logger singleton using Python's __new__ method.
By overriding __new__, we intercept object creation and ensure that only
one Logger instance is ever constructed. Subsequent calls to Logger()
return the already-existing object.
"""

from datetime import datetime


class Logger:
    """
    Singleton Logger.

    Uses __new__ to guarantee a single instance. The _initialized flag
    prevents __init__ from resetting state on repeated calls.
    """

    # ── The Singleton Instance (class-level reference) ──
    _instance = None
    _initialized = False

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

    def __init__(self):
        # Guard against re-initialization on subsequent Logger() calls
        if Logger._initialized:
            return
        Logger._initialized = True

        self._logs: list[dict] = []
        self._log_level: str = "INFO"

    # ── Configuration ──
    def set_log_level(self, level: str) -> None:
        valid_levels = {"DEBUG", "INFO", "WARN", "ERROR"}
        if level not in valid_levels:
            raise ValueError(f"Invalid log level: {level}")
        self._log_level = level
        print(f"[Logger] Log level set to {level}")

    # ── Core Logging Methods ──
    def _log(self, level: str, message: str) -> None:
        timestamp = datetime.now().isoformat()
        entry = {"timestamp": timestamp, "level": level, "message": message}
        self._logs.append(entry)
        print(f"[{timestamp}] [{level}] {message}")

    def info(self, message: str) -> None:
        self._log("INFO", message)

    def warn(self, message: str) -> None:
        self._log("WARN", message)

    def error(self, message: str) -> None:
        self._log("ERROR", message)

    def debug(self, message: str) -> None:
        self._log("DEBUG", message)

    # ── Retrieve Full Log History ──
    def get_history(self) -> list[dict]:
        return list(self._logs)
