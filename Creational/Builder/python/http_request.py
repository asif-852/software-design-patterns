"""
http_request.py — The Product

This module defines the immutable HttpRequest object that the Builder
constructs. Once created, its properties are read-only via @property
decorators, enforcing immutability.
"""

from typing import Optional


class HttpRequest:
    """The Product: an immutable HTTP request."""

    def __init__(
        self,
        url: str,
        method: str,
        headers: dict[str, str],
        body: Optional[str],
        timeout: Optional[int],
        auth: Optional[str],
    ) -> None:
        # Store in name-mangled attributes to prevent external mutation
        self.__url = url
        self.__method = method
        self.__headers = dict(headers)  # defensive copy
        self.__body = body
        self.__timeout = timeout
        self.__auth = auth

    # ── Read-only properties ──

    @property
    def url(self) -> str:
        return self.__url

    @property
    def method(self) -> str:
        return self.__method

    @property
    def headers(self) -> dict[str, str]:
        return dict(self.__headers)  # return a copy

    @property
    def body(self) -> Optional[str]:
        return self.__body

    @property
    def timeout(self) -> Optional[int]:
        return self.__timeout

    @property
    def auth(self) -> Optional[str]:
        return self.__auth

    # ── Pretty-print the request for demonstration ──
    def __str__(self) -> str:
        parts = [
            f"  Method:  {self.__method}",
            f"  URL:     {self.__url}",
        ]

        if self.__headers:
            parts.append("  Headers:")
            for key, value in self.__headers.items():
                parts.append(f"    {key}: {value}")

        if self.__body:
            parts.append(f"  Body:    {self.__body}")
        if self.__timeout:
            parts.append(f"  Timeout: {self.__timeout}ms")
        if self.__auth:
            parts.append(f"  Auth:    {self.__auth}")

        return "HttpRequest {\n" + "\n".join(parts) + "\n}"
