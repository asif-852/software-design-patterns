/**
 * app.js — A Simulated Application Service
 *
 * This module represents a separate part of the application that also
 * needs logging. It imports the same Logger singleton and writes to it.
 * When the main entry point later inspects the log history, the entries
 * from this service will be present — proving the instance is shared.
 */

const Logger = require("./Logger");

class AppService {
    constructor(serviceName) {
        this.serviceName = serviceName;
        // ── Access the same Singleton instance ──
        this.logger = Logger.getInstance();
    }

    processRequest(requestId) {
        this.logger.info(
            `[${this.serviceName}] Processing request #${requestId}...`
        );
        // Simulate work
        this.logger.debug(
            `[${this.serviceName}] Validated payload for request #${requestId}`
        );
        this.logger.info(
            `[${this.serviceName}] Request #${requestId} completed successfully.`
        );
    }

    handleError(errorCode) {
        this.logger.error(
            `[${this.serviceName}] Encountered error: ${errorCode}`
        );
    }
}

module.exports = AppService;
