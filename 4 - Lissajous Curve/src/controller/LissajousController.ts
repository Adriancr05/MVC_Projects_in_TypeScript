/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 22 2026
 * @desc LissajousController — wires the model and the view and runs the animation loop.
 */

import { LissajousView } from '../view/LissajousView.js';
import { LissajousModel } from '../model/LissajousModel.js';
import { CurveParamName, CurveParams } from '../model/LissajousState.js';

/** Controller of the Lissajous Curve application. */
export class LissajousController {
  private static readonly INITIAL_PARAMS: CurveParams = {
    amplitudeX: 150,
    amplitudeY: 150,
    frequencyX: 6,
    frequencyY: 7,
    phaseShift: 0,
  };

  /** Longest simulated step, so a hidden tab does not make the curve jump. */
  private static readonly MAX_STEP_SEC = 0.05;

  private readonly model = new LissajousModel(LissajousController.INITIAL_PARAMS);
  private readonly view = new LissajousView(LissajousController.INITIAL_PARAMS);
  private animationFrameId: number | null = null;
  private previousTimestamp: number | null = null;

  /** Wires the view callbacks, renders the curve and starts the animation. */
  constructor() {
    this.view.setOnParamChange((name, value) => this.handleParamChange(name, value));
    this.view.setOnAnimateChange((animating) => this.handleAnimateChange(animating));
    this.render();
    this.startAnimation();
  }

  /** Passes the current model state to the view. */
  private render(): void {
    this.view.update(this.model.getState());
  }

  /**
   * Handles a parameter change from the controls.
   * @param name - Parameter that changed.
   * @param value - New value.
   */
  private handleParamChange(name: CurveParamName, value: number): void {
    this.model.setParam(name, value);
    this.render();
  }

  /**
   * Starts or stops the animation.
   * @param animating - Whether to animate.
   */
  private handleAnimateChange(animating: boolean): void {
    this.model.setAnimating(animating);
    if (animating) {
      this.startAnimation();
    } else if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    this.render();
  }

  /** Requests the first animation frame. */
  private startAnimation(): void {
    this.previousTimestamp = null;
    this.animationFrameId = requestAnimationFrame(this.animationLoop);
  }

  /**
   * Advances the phase by the real time elapsed since the previous frame.
   * @param timestamp - Time provided by `requestAnimationFrame`.
   */
  private animationLoop = (timestamp: number): void => {
    if (!this.model.isAnimating()) return;
    if (this.previousTimestamp === null) this.previousTimestamp = timestamp;
    const deltaSec = Math.min((timestamp - this.previousTimestamp) / 1000, LissajousController.MAX_STEP_SEC);
    this.previousTimestamp = timestamp;
    this.model.tick(deltaSec);
    this.render();
    this.animationFrameId = requestAnimationFrame(this.animationLoop);
  };
}
