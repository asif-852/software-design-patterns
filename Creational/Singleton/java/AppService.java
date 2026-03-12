/**
 * AppService.java — A Simulated Application Service
 *
 * This class represents a separate part of the application that also
 * needs logging. It obtains the same Logger singleton and writes to it.
 * When the main entry point later inspects the log history, the entries
 * from this service will be present — proving the instance is shared.
 */

public class AppService {

    private final String serviceName;
    private final Logger logger;

    public AppService(String serviceName) {
        this.serviceName = serviceName;
        // ── Access the same Singleton instance ──
        this.logger = Logger.getInstance();
    }

    public void processRequest(int requestId) {
        logger.info("[" + serviceName + "] Processing request #" + requestId + "...");
        logger.debug("[" + serviceName + "] Validated payload for request #" + requestId);
        logger.info("[" + serviceName + "] Request #" + requestId + " completed successfully.");
    }

    public void handleError(String errorCode) {
        logger.error("[" + serviceName + "] Encountered error: " + errorCode);
    }
}
