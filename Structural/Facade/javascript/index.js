/**
 * index.js — Facade Pattern Demo: Home Media Center
 * Entry point for the JavaScript implementation.
 * See README.md for the full pattern discussion.
 *
 * Language-Specific Notes:
 * - Uses CommonJS modules (require/module.exports) for broad Node.js compatibility.
 * - ES6 class syntax is used for all subsystem and facade classes.
 * - No external dependencies are required.
 */

const { Amplifier } = require("./amplifier");
const { StreamingPlayer } = require("./streamingPlayer");
const { Projector } = require("./projector");
const { TheaterLights } = require("./theaterLights");
const { HomeTheaterFacade } = require("./homeTheaterFacade");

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
