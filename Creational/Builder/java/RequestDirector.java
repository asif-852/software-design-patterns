/**
 * RequestDirector.java — The Director
 *
 * This class defines pre-configured builder recipes for common HTTP
 * request types. The Director uses the Builder's fluent API internally
 * to construct fully-configured HttpRequest objects.
 */

public class RequestDirector {

    // ── Recipe: JSON API GET request ──
    public HttpRequest buildJsonApiGet(String url) {
        return new HttpRequestBuilder()
            .setUrl(url)
            .setMethod("GET")
            .addHeader("Accept", "application/json")
            .addHeader("Content-Type", "application/json")
            .setTimeout(5000)
            .build();
    }

    // ── Recipe: Form POST request ──
    public HttpRequest buildFormPost(String url, String formData) {
        return new HttpRequestBuilder()
            .setUrl(url)
            .setMethod("POST")
            .addHeader("Content-Type", "application/x-www-form-urlencoded")
            .setBody(formData)
            .setTimeout(10000)
            .build();
    }

    // ── Recipe: Authenticated GET request ──
    public HttpRequest buildAuthenticatedGet(String url, String token) {
        return new HttpRequestBuilder()
            .setUrl(url)
            .setMethod("GET")
            .addHeader("Accept", "application/json")
            .setAuth("Bearer " + token)
            .setTimeout(8000)
            .build();
    }
}
