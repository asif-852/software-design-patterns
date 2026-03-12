/**
 * app.ts — A Simulated Application Service
 *
 * This module represents a separate part of the application that also
 * needs logging. It imports the same Logger singleton and writes to it.
 * When the main entry point later inspects the log history, the entries
 * from this service will be present — proving the instance is shared.
 */

import Logger from "./Logger";

class AppService {
    private serviceName: string;
    private logger: Logger;

    constructor(serviceName: string) {
        this.serviceName = serviceName;
        // ── Access the same Singleton instance ──
        this.logger = Logger.getInstance();
    }

    public processRequest(requestId: number): void {
        this.logger.info(
            `[${this.serviceName}] Processing request #${requestId}...`
        );
        this.logger.debug(
            `[${this.serviceName}] Validated payload for request #${requestId}`
        );
        this.logger.info(
            `[${this.serviceName}] Request #${requestId} completed successfully.`
        );
    }

    public handleError(errorCode: string): void {
        this.logger.error(
            `[${this.serviceName}] Encountered error: ${errorCode}`
        );
    }
}

export default AppService;
