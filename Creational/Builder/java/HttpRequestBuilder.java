/**
 * HttpRequestBuilder.java — The Builder
 *
 * This class defines the Builder that constructs HttpRequest objects
 * step by step through a fluent API. Each setter method returns `this`,
 * enabling clean method chaining. The `build()` method validates the
 * accumulated state and produces an immutable HttpRequest.
 */

import java.util.HashMap;
import java.util.Map;
import java.util.Set;

public class HttpRequestBuilder {

    private static final Set<String> VALID_METHODS =
        Set.of("GET", "POST", "PUT", "DELETE", "PATCH");

    // ── Internal state accumulated during building ──
    private String url = null;
    private String method = "GET";
    private Map<String, String> headers = new HashMap<>();
    private String body = null;
    private Integer timeout = null;
    private String auth = null;

    // ── Fluent Setters (each returns `this` for chaining) ──

    public HttpRequestBuilder setUrl(String url) {
        this.url = url;
        return this;
    }

    public HttpRequestBuilder setMethod(String method) {
        String upper = method.toUpperCase();
        if (!VALID_METHODS.contains(upper)) {
            throw new IllegalArgumentException("Invalid HTTP method: " + method);
        }
        this.method = upper;
        return this;
    }

    public HttpRequestBuilder addHeader(String key, String value) {
        this.headers.put(key, value);
        return this;
    }

    public HttpRequestBuilder setBody(String body) {
        this.body = body;
        return this;
    }

    public HttpRequestBuilder setTimeout(int timeout) {
        if (timeout <= 0) {
            throw new IllegalArgumentException(
                "Timeout must be a positive number, got: " + timeout);
        }
        this.timeout = timeout;
        return this;
    }

    public HttpRequestBuilder setAuth(String auth) {
        this.auth = auth;
        return this;
    }

    // ── Build: validate and produce the immutable Product ──
    public HttpRequest build() {
        if (url == null || url.isEmpty()) {
            throw new IllegalStateException("URL is required to build an HttpRequest.");
        }

        return new HttpRequest(url, method, new HashMap<>(headers), body, timeout, auth);
    }
}
