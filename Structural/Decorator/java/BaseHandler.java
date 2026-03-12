import java.util.HashMap;
import java.util.Map;

/**
 * BaseHandler — The Concrete Component
 *
 * The core request handler that produces a simple 200 OK response.
 * Decorators wrap this handler to add additional behavior (logging, auth, etc.)
 * without modifying this class.
 */

// The Concrete Component
public class BaseHandler implements RequestHandler {

    @Override
    @SuppressWarnings("unchecked")
    public Map<String, Object> handle(Map<String, Object> request) {
        String method = (String) request.get("method");
        String url = (String) request.get("url");

        System.out.println("  [BaseHandler] Processing " + method + " " + url);

        Map<String, Object> response = new HashMap<>();
        Map<String, String> headers = new HashMap<>();
        headers.put("Content-Type", "text/plain");

        response.put("status", 200);
        response.put("headers", headers);
        response.put("body", "Hello from " + url);

        return response;
    }
}
