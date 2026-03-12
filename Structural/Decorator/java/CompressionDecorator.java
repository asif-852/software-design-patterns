import java.util.Map;

/**
 * CompressionDecorator — Concrete Decorator (Compression Middleware)
 *
 * After the inner handler produces a response, this decorator adds a
 * Content-Encoding: gzip header to simulate response compression.
 * In production, this would actually compress the response body.
 */

// The Concrete Decorator — Compression
public class CompressionDecorator extends RequestHandlerDecorator {

    public CompressionDecorator(RequestHandler wrappedHandler) {
        super(wrappedHandler);
    }

    @Override
    @SuppressWarnings("unchecked")
    public Map<String, Object> handle(Map<String, Object> request) {
        Map<String, Object> response = super.handle(request);

        int status = (int) response.get("status");

        // Only compress successful responses
        if (status == 200) {
            System.out.println(
                "  [CompressionDecorator] Compressing response body (gzip)"
            );

            Map<String, String> headers =
                (Map<String, String>) response.get("headers");
            headers.put("Content-Encoding", "gzip");

            String body = (String) response.get("body");
            response.put("body", "[compressed] " + body);
        }

        return response;
    }
}
