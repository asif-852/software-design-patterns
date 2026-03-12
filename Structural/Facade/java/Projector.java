/**
 * Projector.java
 * Subsystem — Video projector with on/off and widescreen mode.
 * Part of the Facade pattern demo (see README.md).
 */

public class Projector {

    /** Turn the projector on. */
    public void on() {
        System.out.println("  Projector: Powering on.");
    }

    /** Turn the projector off. */
    public void off() {
        System.out.println("  Projector: Shutting down.");
    }

    /** Switch to widescreen mode. */
    public void setWideScreenMode() {
        System.out.println("  Projector: Setting widescreen mode (16:9).");
    }
}
