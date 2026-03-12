/**
 * Logger.java — The Singleton Class
 *
 * This class defines a thread-safe Singleton Logger using the
 * "double-checked locking" idiom. The constructor is private,
 * preventing external instantiation. The static {@code getInstance()}
 * method is the only way to obtain the Logger.
 */

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Logger {

    // ── The Singleton Instance (volatile for thread safety) ──
    private static volatile Logger instance = null;

    private final List<String> logs;
    private String logLevel;
    private final DateTimeFormatter formatter;

    // ── Private constructor prevents `new Logger()` from outside ──
    private Logger() {
        this.logs = new ArrayList<>();
        this.logLevel = "INFO";
        this.formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss");
    }

    // ── Global Access Point (thread-safe, double-checked locking) ──
    public static Logger getInstance() {
        if (instance == null) {
            synchronized (Logger.class) {
                if (instance == null) {
                    instance = new Logger();
                }
            }
        }
        return instance;
    }

    // ── Configuration ──
    public void setLogLevel(String level) {
        List<String> validLevels = List.of("DEBUG", "INFO", "WARN", "ERROR");
        if (!validLevels.contains(level)) {
            throw new IllegalArgumentException("Invalid log level: " + level);
        }
        this.logLevel = level;
        System.out.println("[Logger] Log level set to " + level);
    }

    // ── Core Logging Methods ──
    private void log(String level, String message) {
        String timestamp = LocalDateTime.now().format(formatter);
        String entry = "[" + timestamp + "] [" + level + "] " + message;
        logs.add(entry);
        System.out.println(entry);
    }

    public void info(String message) {
        log("INFO", message);
    }

    public void warn(String message) {
        log("WARN", message);
    }

    public void error(String message) {
        log("ERROR", message);
    }

    public void debug(String message) {
        log("DEBUG", message);
    }

    // ── Retrieve Full Log History ──
    public List<String> getHistory() {
        return Collections.unmodifiableList(logs);
    }
}
