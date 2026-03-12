"""
http_request_builder.py — The Builder

This module defines the Builder that constructs HttpRequest objects
step by step through a fluent API. Each setter method returns `self`,
enabling clean method chaining. The `build()` method validates the
accumulated state and produces an immutable HttpRequest.
"""

from typing import Optional
from http_request import HttpRequest

VALID_METHODS = {"GET", "POST", "PUT", "DELETE", "PATCH"}


class HttpRequestBuilder:
    """The Builder: fluent API for constructing HttpRequest objects."""

    def __init__(self) -> None:
        # ── Internal state accumulated during building ──
        self._url: Optional[str] = None
        self._method: str = "GET"
        self._headers: dict[str, str] = {}
        self._body: Optional[str] = None
        self._timeout: Optional[int] = None
        self._auth: Optional[str] = None

    # ── Fluent Setters (each returns `self` for chaining) ──

    def set_url(self, url: str) -> "HttpRequestBuilder":
        self._url = url
        return self

    def set_method(self, method: str) -> "HttpRequestBuilder":
        upper = method.upper()
        if upper not in VALID_METHODS:
            raise ValueError(f"Invalid HTTP method: {method}")
        self._method = upper
        return self

    def add_header(self, key: str, value: str) -> "HttpRequestBuilder":
        self._headers[key] = value
        return self

    def set_body(self, body: str) -> "HttpRequestBuilder":
        self._body = body
        return self

    def set_timeout(self, timeout: int) -> "HttpRequestBuilder":
        if timeout <= 0:
            raise ValueError(f"Timeout must be a positive number, got: {timeout}")
        self._timeout = timeout
        return self

    def set_auth(self, auth: str) -> "HttpRequestBuilder":
        self._auth = auth
        return self

    # ── Build: validate and produce the immutable Product ──
    def build(self) -> HttpRequest:
        if not self._url:
            raise ValueError("URL is required to build an HttpRequest.")

        return HttpRequest(
            url=self._url,
            method=self._method,
            headers=dict(self._headers),
            body=self._body,
            timeout=self._timeout,
            auth=self._auth,
        )
