/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 27 2026
 * @desc Entry point of the Hangman game.
 */

import { HangmanController } from './controller/HangmanController.js';

/** Bootstraps the application. */
function main(): void {
  new HangmanController();
}

main();
