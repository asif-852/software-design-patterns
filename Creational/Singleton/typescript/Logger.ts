/**
 * Logger.ts — The Singleton Class
 *
 * This module defines the Logger singleton with full TypeScript typing.
 * A private constructor prevents external instantiation. The static
 * `getInstance()` method is the only way to obtain the Logger.
 */

type LogLevel = "DEBUG" | "INFO" | "WARN" | "ERROR";

interface LogEntry {
    timestamp: string;
    level: LogLevel;
    message: string;
}

class Logger {
    // ── The Singleton Instance ──
    private static instance: Logger | null = null;

    private logs: LogEntry[] = [];
    private logLevel: LogLevel = "INFO";

    // ── Private constructor prevents `new Logger()` from outside ──
    private constructor() { }

    // ── Global Access Point ──
    public static getInstance(): Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }

    // ── Configuration ──
    public setLogLevel(level: LogLevel): void {
        this.logLevel = level;
        console.log(`[Logger] Log level set to ${level}`);
    }

    // ── Core Logging Methods ──
    private log(level: LogLevel, message: string): void {
        const timestamp: string = new Date().toISOString();
        const entry: LogEntry = { timestamp, level, message };
        this.logs.push(entry);
        console.log(`[${timestamp}] [${level}] ${message}`);
    }

    public info(message: string): void {
        this.log("INFO", message);
    }

    public warn(message: string): void {
        this.log("WARN", message);
    }

    public error(message: string): void {
        this.log("ERROR", message);
    }

    public debug(message: string): void {
        this.log("DEBUG", message);
    }

    // ── Retrieve Full Log History ──
    public getHistory(): LogEntry[] {
        return [...this.logs];
    }
}

export default Logger;
export { LogLevel, LogEntry };
