import java.util.Map;

/**
 * RequestHandlerDecorator — The Abstract Decorator
 *
 * Wraps a RequestHandler and delegates the {@code handle()} call to it.
 * Concrete decorators extend this class to inject additional behavior
 * before or after delegation.
 */

// The Abstract Decorator
public abstract class RequestHandlerDecorator implements RequestHandler {

    protected final RequestHandler wrappedHandler;

    public RequestHandlerDecorator(RequestHandler wrappedHandler) {
        this.wrappedHandler = wrappedHandler;
    }

    @Override
    public Map<String, Object> handle(Map<String, Object> request) {
        return wrappedHandler.handle(request);
    }
}
