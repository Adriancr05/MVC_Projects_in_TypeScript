/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 22 2026
 * @desc LissajousModel — curve parameters, phase animation and curve sampling.
 */

import { CurveParamName, CurveParams, LissajousState, Point2D } from './LissajousState.js';

/** Model of the Lissajous Curve application. */
export class LissajousModel {
  /** Number of intervals used to sample one period of the curve. */
  static readonly STEPS = 2000;
  /** Animation speed in multiples of π radians per second. */
  static readonly ANIMATION_SPEED = 0.05;

  private readonly params: CurveParams;
  private animationOffset = 0;
  private animating = true;

  /**
   * Creates the model.
   * @param initialParams - Initial curve parameters.
   */
  constructor(initialParams: CurveParams) {
    this.params = { ...initialParams };
  }

  /**
   * Changes one curve parameter. Changing the phase restarts the animation offset
   * so the curve shows exactly the phase the user chose.
   * @param name - Parameter to change.
   * @param value - New value (ignored if not finite).
   */
  setParam(name: CurveParamName, value: number): void {
    if (!Number.isFinite(value)) return;
    this.params[name] = value;
    if (name === 'phaseShift') this.animationOffset = 0;
  }

  /**
   * Starts or stops the phase animation. When it stops, the animated phase becomes the chosen phase.
   * @param animating - Whether to animate.
   */
  setAnimating(animating: boolean): void {
    if (!animating && this.animating) {
      this.params.phaseShift = this.getAnimatedPhase();
      this.animationOffset = 0;
    }
    this.animating = animating;
  }

  /** @returns Whether the phase is being animated. */
  isAnimating(): boolean {
    return this.animating;
  }

  /**
   * Advances the phase animation.
   * @param deltaSec - Elapsed time in seconds.
   */
  tick(deltaSec: number): void {
    if (this.animating) this.animationOffset += deltaSec * LissajousModel.ANIMATION_SPEED;
  }

  /**
   * Returns a snapshot of the curve.
   * @returns Immutable {@link LissajousState}.
   */
  getState(): LissajousState {
    return {
      params: { ...this.params },
      animatedPhase: this.getAnimatedPhase(),
      curve: this.sampleCurve(),
      animating: this.animating,
    };
  }

  /** @returns The phase including the animation offset, wrapped to [0, 2). */
  private getAnimatedPhase(): number {
    const phase = this.params.phaseShift + this.animationOffset;
    return ((phase % 2) + 2) % 2;
  }

  /**
   * Samples one full period of the parametric equations.
   * @returns `STEPS + 1` points.
   */
  private sampleCurve(): Point2D[] {
    const { amplitudeX, amplitudeY, frequencyX, frequencyY } = this.params;
    const phase = this.getAnimatedPhase() * Math.PI;
    const points: Point2D[] = [];
    for (let i = 0; i <= LissajousModel.STEPS; i++) {
      const t = (i / LissajousModel.STEPS) * 2 * Math.PI;
      points.push({
        x: amplitudeX * Math.sin(frequencyX * t + phase),
        y: amplitudeY * Math.sin(frequencyY * t),
      });
    }
    return points;
  }
}
