/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc ProjectileModel — holds every launch and advances the simulation.
 */

import { Projectile } from './Projectile.js';
import { LaunchData, LaunchParams, LaunchSummary, ProjectileState } from './ProjectileState.js';

/** Model of the Projectile application. */
export class ProjectileModel {
  private readonly launches: LaunchData[] = [];
  private projectile: Projectile | null = null;
  private currentParams: LaunchParams | null = null;
  private summary: LaunchSummary | null = null;
  private scale = 0;

  /**
   * Sets the drawing scale.
   * @param scale - Pixels per metre (must be positive).
   */
  setScale(scale: number): void {
    if (scale > 0) this.scale = scale;
  }

  /** @returns Whether a drawing scale has already been set. */
  hasScale(): boolean {
    return this.scale > 0;
  }

  /**
   * Starts a new launch. Any launch still in the air is discarded.
   * @param params - Launch parameters.
   * @returns The new projectile (useful to compute its theoretical range).
   */
  launch(params: LaunchParams): Projectile {
    this.currentParams = params;
    this.summary = null;
    this.projectile = new Projectile(params.initialHeight, params.initialSpeed, params.angleDegrees);
    return this.projectile;
  }

  /**
   * Advances the current projectile. When it lands, the launch is stored and its summary computed.
   * @param deltaSec - Elapsed time in seconds.
   * @returns `true` while the projectile is in the air.
   */
  tick(deltaSec: number): boolean {
    if (!this.projectile || !this.currentParams || this.projectile.isFinished()) return false;
    const alive = this.projectile.update(deltaSec);
    if (!alive) {
      this.summary = {
        time: this.projectile.getTime(),
        range: this.projectile.getRange(),
        maxHeight: this.projectile.getMaxHeight(),
      };
      this.launches.push({
        path: this.projectile.getPath(),
        color: this.currentParams.color,
        drawTrajectory: this.currentParams.drawTrajectory,
      });
    }
    return alive;
  }

  /**
   * Returns a snapshot of the simulation.
   * @returns Immutable {@link ProjectileState}.
   */
  getState(): ProjectileState {
    const flight = this.projectile && this.currentParams
      ? {
        params: this.currentParams,
        path: [...this.projectile.getPath()],
        position: this.projectile.getPosition(),
      }
      : null;
    return {
      scale: this.scale,
      launches: [...this.launches],
      flight,
      summary: this.summary,
      inFlight: this.projectile !== null && !this.projectile.isFinished(),
    };
  }
}
