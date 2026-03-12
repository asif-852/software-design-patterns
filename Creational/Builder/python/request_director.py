"""
request_director.py — The Director

This module defines pre-configured builder recipes for common HTTP
request types. The Director encapsulates frequently-used construction
sequences so client code doesn't have to repeat them.
"""

from http_request import HttpRequest
from http_request_builder import HttpRequestBuilder


class RequestDirector:
    """The Director: pre-built recipes for common request configurations."""

    # ── Recipe: JSON API GET request ──
    def build_json_api_get(self, url: str) -> HttpRequest:
        return (
            HttpRequestBuilder()
            .set_url(url)
            .set_method("GET")
            .add_header("Accept", "application/json")
            .add_header("Content-Type", "application/json")
            .set_timeout(5000)
            .build()
        )

    # ── Recipe: Form POST request ──
    def build_form_post(self, url: str, form_data: str) -> HttpRequest:
        return (
            HttpRequestBuilder()
            .set_url(url)
            .set_method("POST")
            .add_header("Content-Type", "application/x-www-form-urlencoded")
            .set_body(form_data)
            .set_timeout(10000)
            .build()
        )

    # ── Recipe: Authenticated GET request ──
    def build_authenticated_get(self, url: str, token: str) -> HttpRequest:
        return (
            HttpRequestBuilder()
            .set_url(url)
            .set_method("GET")
            .add_header("Accept", "application/json")
            .set_auth(f"Bearer {token}")
            .set_timeout(8000)
            .build()
        )
