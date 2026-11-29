/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc Entry point for the Balatro SPA.
 */

import { BalatroController } from './controller/BalatroController.js';

/** Bootstraps the Balatro application. */
function main(): void {
  new BalatroController();
}

main();
