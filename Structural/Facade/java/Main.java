/**
 * Main.java — Facade Pattern Demo: Home Media Center
 * Entry point for the Java implementation.
 * See README.md for the full pattern discussion.
 *
 * Language-Specific Notes:
 * - Uses strict OOP with private final fields and explicit access modifiers.
 * - All subsystem references in the Facade are declared as private final for immutability.
 * - Each class resides in its own file per Java convention.
 * - Run with: cd Structural/Facade/java && javac *.java && java Main
 */

public class Main {

    public static void main(String[] args) {
        // --- Create the complex subsystems ---
        Amplifier amplifier = new Amplifier();
        StreamingPlayer player = new StreamingPlayer();
        Projector projector = new Projector();
        TheaterLights lights = new TheaterLights();

        // --- Create the Facade that simplifies interaction ---
        HomeTheaterFacade homeTheater = new HomeTheaterFacade(
            amplifier, player, projector, lights
        );

        // --- Use the simplified interface ---
        homeTheater.watchMovie("Interstellar");
        homeTheater.endMovie();
    }
}
