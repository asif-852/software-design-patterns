/**
 * TheaterLights.java
 * Subsystem — Ambient theater lighting with on/off and dimming.
 * Part of the Facade pattern demo (see README.md).
 */

public class TheaterLights {

    /** Turn the lights on (full brightness). */
    public void on() {
        System.out.println("  TheaterLights: Lights on (full brightness).");
    }

    /** Turn the lights off. */
    public void off() {
        System.out.println("  TheaterLights: Lights off.");
    }

    /** Dim the lights to a specific level (0-100). */
    public void dim(int level) {
        System.out.println("  TheaterLights: Dimming to " + level + "%.");
    }
}
