/**
 * index.ts — Facade Pattern Demo: Home Media Center
 * Entry point for the TypeScript implementation.
 * See README.md for the full pattern discussion.
 *
 * Language-Specific Notes:
 * - Uses ES module imports with explicit type annotations on all classes.
 * - All subsystem fields in the Facade are marked `private` for encapsulation.
 * - Run with: npx tsx Structural/Facade/typescript/index.ts
 */

import { Amplifier } from "./amplifier";
import { StreamingPlayer } from "./streamingPlayer";
import { Projector } from "./projector";
import { TheaterLights } from "./theaterLights";
import { HomeTheaterFacade } from "./homeTheaterFacade";

// --- Create the complex subsystems ---
const amplifier = new Amplifier();
const player = new StreamingPlayer();
const projector = new Projector();
const lights = new TheaterLights();

// --- Create the Facade that simplifies interaction ---
const homeTheater = new HomeTheaterFacade(amplifier, player, projector, lights);

// --- Use the simplified interface ---
homeTheater.watchMovie("Interstellar");
homeTheater.endMovie();
