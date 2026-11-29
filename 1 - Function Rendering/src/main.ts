/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc Entry point of the Function Rendering application.
 */

import { FunctionController } from './controller/FunctionController.js';

/** Bootstraps the application. */
function main(): void {
  new FunctionController();
}

main();
