/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc ProjectileController — wires the model and the view and runs the animation loop.
 */

import { ProjectileView } from '../view/ProjectileView.js';
import { ProjectileModel } from '../model/ProjectileModel.js';
import { LaunchParams } from '../model/ProjectileState.js';

/** Controller of the Projectile application. */
export class ProjectileController {
  /** Longest simulated step, so a hidden tab does not make the projectile jump. */
  private static readonly MAX_STEP_SEC = 0.05;

  private readonly model: ProjectileModel = new ProjectileModel();
  private readonly view: ProjectileView = new ProjectileView();
  private animationFrameId: number | null = null;
  private previousTimestamp: number | null = null;

  /** Wires the view callbacks and renders the initial (empty) state. */
  constructor() {
    this.view.setOnLaunch((params) => this.handleLaunch(params));
    this.render();
  }

  /** Passes the current model state to the view. */
  private render(): void {
    this.view.update(this.model.getState());
  }

  /**
   * Starts a new launch. The drawing scale is fixed from the first launch
   * so that later trajectories can be compared on the same axes.
   * @param params - Launch parameters chosen by the user.
   */
  private handleLaunch(params: LaunchParams): void {
    if (this.animationFrameId !== null) cancelAnimationFrame(this.animationFrameId);
    const projectile = this.model.launch(params);
    if (!this.model.hasScale()) {
      const scale = this.view.computeAutoScale(
        projectile.getTheoreticalRange(),
        projectile.getTheoreticalMaxHeight(),
      );
      this.model.setScale(Math.max(scale, 0.1));
    }
    this.previousTimestamp = null;
    this.render();
    this.animationFrameId = requestAnimationFrame(this.animationLoop);
  }

  /**
   * Advances the simulation by the real time elapsed since the previous frame.
   * @param timestamp - Time provided by `requestAnimationFrame`.
   */
  private animationLoop = (timestamp: number): void => {
    if (this.previousTimestamp === null) this.previousTimestamp = timestamp;
    const deltaSec = Math.min((timestamp - this.previousTimestamp) / 1000, ProjectileController.MAX_STEP_SEC);
    this.previousTimestamp = timestamp;
    const alive = this.model.tick(deltaSec);
    this.render();
    this.animationFrameId = alive ? requestAnimationFrame(this.animationLoop) : null;
  };
}
