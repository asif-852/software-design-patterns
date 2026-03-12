/**
 * HttpRequest.java — The Product
 *
 * This class defines the immutable HttpRequest object that the Builder
 * constructs. All fields are `private final`, and access is provided
 * through getter methods. Collections are wrapped with
 * Collections.unmodifiableMap() to prevent mutation.
 */

import java.util.Collections;
import java.util.Map;

public class HttpRequest {

    // ── Immutable fields ──
    private final String url;
    private final String method;
    private final Map<String, String> headers;
    private final String body;
    private final Integer timeout;
    private final String auth;

    // ── Package-private constructor — only the Builder can create instances ──
    HttpRequest(String url, String method, Map<String, String> headers,
                String body, Integer timeout, String auth) {
        this.url = url;
        this.method = method;
        this.headers = Collections.unmodifiableMap(headers);
        this.body = body;
        this.timeout = timeout;
        this.auth = auth;
    }

    // ── Getters (read-only access) ──

    public String getUrl() {
        return url;
    }

    public String getMethod() {
        return method;
    }

    public Map<String, String> getHeaders() {
        return headers;
    }

    public String getBody() {
        return body;
    }

    public Integer getTimeout() {
        return timeout;
    }

    public String getAuth() {
        return auth;
    }

    // ── Pretty-print the request for demonstration ──
    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        sb.append("HttpRequest {\n");
        sb.append("  Method:  ").append(method).append("\n");
        sb.append("  URL:     ").append(url).append("\n");

        if (!headers.isEmpty()) {
            sb.append("  Headers:\n");
            for (Map.Entry<String, String> entry : headers.entrySet()) {
                sb.append("    ").append(entry.getKey())
                  .append(": ").append(entry.getValue()).append("\n");
            }
        }

        if (body != null) sb.append("  Body:    ").append(body).append("\n");
        if (timeout != null) sb.append("  Timeout: ").append(timeout).append("ms\n");
        if (auth != null) sb.append("  Auth:    ").append(auth).append("\n");

        sb.append("}");
        return sb.toString();
    }
}
