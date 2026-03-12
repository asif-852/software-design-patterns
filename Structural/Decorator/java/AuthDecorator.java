import java.util.HashMap;
import java.util.Map;

/**
 * AuthDecorator — Concrete Decorator (Authentication Middleware)
 *
 * Checks for a valid Authorization header before allowing the request
 * to proceed. If the token is missing or invalid, it short-circuits the
 * chain and returns a 401 Unauthorized response.
 */

// The Concrete Decorator — Authentication
public class AuthDecorator extends RequestHandlerDecorator {

    private final String validToken;

    public AuthDecorator(RequestHandler wrappedHandler) {
        this(wrappedHandler, "Bearer secret-token");
    }

    public AuthDecorator(RequestHandler wrappedHandler, String validToken) {
        super(wrappedHandler);
        this.validToken = validToken;
    }

    @Override
    @SuppressWarnings("unchecked")
    public Map<String, Object> handle(Map<String, Object> request) {
        Map<String, String> requestHeaders =
            (Map<String, String>) request.getOrDefault("headers", new HashMap<>());

        String authHeader = requestHeaders.getOrDefault("Authorization", "");

        if (!authHeader.equals(validToken)) {
            System.out.println(
                "  [AuthDecorator] ✖ Unauthorized — invalid or missing token"
            );

            Map<String, Object> response = new HashMap<>();
            Map<String, String> headers = new HashMap<>();
            headers.put("Content-Type", "text/plain");

            response.put("status", 401);
            response.put("headers", headers);
            response.put("body", "Unauthorized");

            return response;
        }

        System.out.println("  [AuthDecorator] ✔ Token validated successfully");
        return super.handle(request);
    }
}
