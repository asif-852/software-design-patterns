/**
 * homeTheaterFacade.js
 * The Facade — Provides a simplified interface to the home theater subsystems.
 * Part of the Facade pattern demo (see README.md).
 */

class HomeTheaterFacade {
  /**
   * @param {object} amplifier      - The Amplifier subsystem
   * @param {object} streamingPlayer - The StreamingPlayer subsystem
   * @param {object} projector      - The Projector subsystem
   * @param {object} theaterLights  - The TheaterLights subsystem
   */
  constructor(amplifier, streamingPlayer, projector, theaterLights) {
    // The Facade holds references to all subsystems
    this.amplifier = amplifier;
    this.streamingPlayer = streamingPlayer;
    this.projector = projector;
    this.theaterLights = theaterLights;
  }

  /**
   * watchMovie — Orchestrates all subsystems to start movie night.
   * One simple call replaces a dozen individual subsystem calls.
   */
  watchMovie(title) {
    console.log(`\n>>> Getting ready to watch "${title}"...\n`);
    this.theaterLights.dim(15);
    this.projector.on();
    this.projector.setWideScreenMode();
    this.amplifier.on();
    this.amplifier.setVolume(7);
    this.streamingPlayer.on();
    this.streamingPlayer.play(title);
    console.log(`\n>>> Enjoy the movie!\n`);
  }

  /**
   * endMovie — Orchestrates an orderly shutdown of all subsystems.
   */
  endMovie() {
    console.log("\n>>> Shutting down the home theater...\n");
    this.streamingPlayer.stop();
    this.streamingPlayer.off();
    this.amplifier.off();
    this.projector.off();
    this.theaterLights.on();
    console.log("\n>>> Home theater is off. Goodnight!\n");
  }
}

module.exports = { HomeTheaterFacade };
