/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 22 2026
 * @desc Entry point of the Lissajous Curve application.
 */

import { LissajousController } from './controller/LissajousController.js';

/** Bootstraps the application. */
function main(): void {
  new LissajousController();
}

main();
