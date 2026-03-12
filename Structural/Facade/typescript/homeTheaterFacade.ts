/**
 * homeTheaterFacade.ts
 * The Facade — Provides a simplified interface to the home theater subsystems.
 * Part of the Facade pattern demo (see README.md).
 */

import { Amplifier } from "./amplifier";
import { StreamingPlayer } from "./streamingPlayer";
import { Projector } from "./projector";
import { TheaterLights } from "./theaterLights";

export class HomeTheaterFacade {
  // The Facade holds references to all subsystems
  private amplifier: Amplifier;
  private streamingPlayer: StreamingPlayer;
  private projector: Projector;
  private theaterLights: TheaterLights;

  constructor(
    amplifier: Amplifier,
    streamingPlayer: StreamingPlayer,
    projector: Projector,
    theaterLights: TheaterLights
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
  watchMovie(title: string): void {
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
  endMovie(): void {
    console.log("\n>>> Shutting down the home theater...\n");
    this.streamingPlayer.stop();
    this.streamingPlayer.off();
    this.amplifier.off();
    this.projector.off();
    this.theaterLights.on();
    console.log("\n>>> Home theater is off. Goodnight!\n");
  }
}
