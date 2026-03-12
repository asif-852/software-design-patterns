import java.util.Map;

/**
 * LoggingDecorator — Concrete Decorator (Logging Middleware)
 *
 * Logs the incoming request method and URL before passing the request
 * to the next handler in the chain. This is the first layer of middleware.
 */

// The Concrete Decorator — Logging
public class LoggingDecorator extends RequestHandlerDecorator {

    public LoggingDecorator(RequestHandler wrappedHandler) {
        super(wrappedHandler);
    }

    @Override
    @SuppressWarnings("unchecked")
    public Map<String, Object> handle(Map<String, Object> request) {
        String method = (String) request.get("method");
        String url = (String) request.get("url");

        System.out.println(
            "  [LoggingDecorator] Incoming request: " + method + " " + url
        );

        Map<String, Object> response = super.handle(request);

        int status = (int) response.get("status");
        System.out.println("  [LoggingDecorator] Response status: " + status);

        return response;
    }
}
