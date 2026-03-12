import java.util.HashMap;
import java.util.Map;

/**
 * Decorator Pattern — HTTP Middleware Pipeline (Java)
 *
 * Entry point demonstrating the Decorator pattern by composing middleware
 * decorators around a base HTTP request handler.
 *
 * See README.md for full pattern discussion and scenario details.
 *
 * Language-specific notes:
 * - Java's interface + abstract class hierarchy enforces the Decorator contract
 *   at compile time — missing {@code handle()} implementations are caught by javac.
 * - The {@code protected final} modifier on {@code wrappedHandler} encapsulates the
 *   wrapped reference while giving concrete decorators access.
 * - Constructor overloading in AuthDecorator provides a clean default-token API.
 * - {@code Map<String, Object>} is used instead of dedicated request/response classes
 *   to keep the demo simple and focused on the pattern structure.
 * - In production, frameworks like Spring Boot use annotations ({@code @Component},
 *   {@code @Order}) and filter chains that follow the same Decorator principle.
 */
public class Main {

    public static void main(String[] args) {
        // --- Build the decorated pipeline: Compression(Auth(Logging(Base))) ---
        RequestHandler baseHandler = new BaseHandler();
        RequestHandler withLogging = new LoggingDecorator(baseHandler);
        RequestHandler withAuth = new AuthDecorator(withLogging);
        RequestHandler pipeline = new CompressionDecorator(withAuth);

        // --- Demo 1: Authorized request ---
        System.out.println("=".repeat(60));
        System.out.println("Demo 1: Authorized Request");
        System.out.println("=".repeat(60));

        Map<String, Object> authorizedRequest = new HashMap<>();
        authorizedRequest.put("method", "GET");
        authorizedRequest.put("url", "/api/users");
        Map<String, String> authHeaders = new HashMap<>();
        authHeaders.put("Authorization", "Bearer secret-token");
        authorizedRequest.put("headers", authHeaders);

        Map<String, Object> response1 = pipeline.handle(authorizedRequest);
        System.out.println("\n  Final Response: " + response1 + "\n");

        // --- Demo 2: Unauthorized request ---
        System.out.println("=".repeat(60));
        System.out.println("Demo 2: Unauthorized Request");
        System.out.println("=".repeat(60));

        Map<String, Object> unauthorizedRequest = new HashMap<>();
        unauthorizedRequest.put("method", "POST");
        unauthorizedRequest.put("url", "/api/admin");
        Map<String, String> badHeaders = new HashMap<>();
        badHeaders.put("Authorization", "Bearer wrong-token");
        unauthorizedRequest.put("headers", badHeaders);

        Map<String, Object> response2 = pipeline.handle(unauthorizedRequest);
        System.out.println("\n  Final Response: " + response2 + "\n");

        // --- Demo 3: Custom decorator composition ---
        System.out.println("=".repeat(60));
        System.out.println("Demo 3: Logging-Only Pipeline (no auth, no compression)");
        System.out.println("=".repeat(60));

        RequestHandler loggingOnlyPipeline = new LoggingDecorator(new BaseHandler());

        Map<String, Object> simpleRequest = new HashMap<>();
        simpleRequest.put("method", "GET");
        simpleRequest.put("url", "/health");
        simpleRequest.put("headers", new HashMap<String, String>());

        Map<String, Object> response3 = loggingOnlyPipeline.handle(simpleRequest);
        System.out.println("\n  Final Response: " + response3 + "\n");
    }
}
