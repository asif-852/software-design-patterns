import java.util.Map;

/**
 * RequestHandler — The Component Interface
 *
 * Defines the contract for handling HTTP requests. Both the base handler
 * and all decorators implement this interface.
 *
 * See README.md for full pattern discussion and scenario details.
 */

// The Component Interface
public interface RequestHandler {

    /**
     * Handle an HTTP request and return a response.
     *
     * @param request the incoming HTTP request
     * @return the HTTP response
     */
    Map<String, Object> handle(Map<String, Object> request);
}
