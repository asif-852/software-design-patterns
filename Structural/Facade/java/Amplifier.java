/**
 * Amplifier.java
 * Subsystem — Audio amplifier with on/off and volume control.
 * Part of the Facade pattern demo (see README.md).
 */

public class Amplifier {

    /** Turn the amplifier on. */
    public void on() {
        System.out.println("  Amplifier: Powering on.");
    }

    /** Turn the amplifier off. */
    public void off() {
        System.out.println("  Amplifier: Shutting down.");
    }

    /** Set the volume level. */
    public void setVolume(int level) {
        System.out.println("  Amplifier: Setting volume to " + level + ".");
    }
}
