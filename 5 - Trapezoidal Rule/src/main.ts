/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 12 2026
 * @desc Entry point of the Trapezoidal Rule application.
 */

import { IntegralController } from './controller/IntegralController.js';

/** Bootstraps the application. */
function main(): void {
  new IntegralController();
}

main();
