/**
 * HomeTheaterFacade.java
 * The Facade — Provides a simplified interface to the home theater subsystems.
 * Part of the Facade pattern demo (see README.md).
 */

public class HomeTheaterFacade {

    // The Facade holds private references to all subsystems
    private final Amplifier amplifier;
    private final StreamingPlayer streamingPlayer;
    private final Projector projector;
    private final TheaterLights theaterLights;

    public HomeTheaterFacade(
        Amplifier amplifier,
        StreamingPlayer streamingPlayer,
        Projector projector,
        TheaterLights theaterLights
    ) {
        this.amplifier = amplifier;
        this.streamingPlayer = streamingPlayer;
        this.projector = projector;
        this.theaterLights = theaterLights;
    }

    /**
     * watchMovie — Orchestrates all subsystems to start movie night.
     * One simple call replaces a dozen individual subsystem calls.
     */
    public void watchMovie(String title) {
        System.out.println("\n>>> Getting ready to watch \"" + title + "\"...\n");
        theaterLights.dim(15);
        projector.on();
        projector.setWideScreenMode();
        amplifier.on();
        amplifier.setVolume(7);
        streamingPlayer.on();
        streamingPlayer.play(title);
        System.out.println("\n>>> Enjoy the movie!\n");
    }

    /**
     * endMovie — Orchestrates an orderly shutdown of all subsystems.
     */
    public void endMovie() {
        System.out.println("\n>>> Shutting down the home theater...\n");
        streamingPlayer.stop();
        streamingPlayer.off();
        amplifier.off();
        projector.off();
        theaterLights.on();
        System.out.println("\n>>> Home theater is off. Goodnight!\n");
    }
}
