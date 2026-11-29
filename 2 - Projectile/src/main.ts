/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc Entry point of the Projectile application.
 */

import { ProjectileController } from './controller/ProjectileController.js';

/** Bootstraps the application. */
function main(): void {
  new ProjectileController();
}

main();
