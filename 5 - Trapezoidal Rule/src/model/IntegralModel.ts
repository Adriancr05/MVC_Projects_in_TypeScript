/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 12 2026
 * @desc IntegralModel — computes the trapezoidal-rule approximation of a definite integral.
 */

import { create, all } from 'mathjs';
import { IntegralState, TrapezoidData, CurvePoint } from './IntegralState.js';

/** Model of the Trapezoidal Rule application. */
export class IntegralModel {
  private expression: string = 'sin(x)';
  private from: number = 0;
  private to: number = Math.PI;
  private steps: number = 5;
  private result: number | null = null;
  private error: string | null = null;
  private trapezoids: TrapezoidData[] = [];
  private curvePoints: CurvePoint[] = [];

  /** Number of intervals used to sample the curve for drawing. */
  static readonly CURVE_SAMPLE_COUNT = 200;
  /** Largest number of trapezoids accepted. */
  static readonly MAX_STEPS = 10000;

  private readonly math = create(all);

  /**
   * Computes the trapezoidal approximation for the given parameters.
   * @param expression - Mathematical expression in terms of x (e.g. "sin(x)").
   * @param from - Lower integration bound.
   * @param to - Upper integration bound.
   * @param steps - Number of equal-width trapezoids (clamped to [1, MAX_STEPS]).
   */
  compute(expression: string, from: number, to: number, steps: number): void {
    this.expression = expression;
    this.from = from;
    this.to = to;
    this.steps = Number.isFinite(steps)
      ? Math.max(1, Math.min(IntegralModel.MAX_STEPS, Math.floor(steps)))
      : 1;
    this.error = null;
    this.result = null;
    this.trapezoids = [];
    this.curvePoints = [];

    if (!expression.trim()) {
      this.error = 'Expression cannot be empty.';
      return;
    }

    if (!isFinite(from) || !isFinite(to)) {
      this.error = 'Bounds must be finite numbers.';
      return;
    }

    if (!Number.isFinite(steps)) {
      this.error = 'Steps must be a number.';
      return;
    }

    try {
      const h = (this.to - this.from) / this.steps;
      let total = 0;

      for (let i = 0; i < this.steps; i++) {
        const x0 = this.from + i * h;
        const x1 = this.from + (i + 1) * h;
        const y0 = this.evaluateAt(x0);
        const y1 = this.evaluateAt(x1);
        const area = (h * (y0 + y1)) / 2;
        total += area;
        this.trapezoids.push({ x0, x1, y0, y1, area });
      }

      this.result = total;
      this.curvePoints = this.sampleCurve();
    } catch (err) {
      this.error = err instanceof Error ? err.message : String(err);
    }
  }

  /**
   * Returns a snapshot of the current model state.
   * @returns Immutable {@link IntegralState} snapshot.
   */
  getState(): IntegralState {
    return {
      expression: this.expression,
      from: this.from,
      to: this.to,
      steps: this.steps,
      result: this.result,
      error: this.error,
      trapezoids: [...this.trapezoids],
      curvePoints: [...this.curvePoints],
    };
  }

  /**
   * Evaluates the stored expression at a single x value.
   * @param x - The value to substitute for the variable x.
   * @returns Numeric result of f(x).
   * @throws Error if the expression is invalid or evaluation fails.
   */
  evaluateAt(x: number): number {
    const result = this.math.evaluate(this.expression, { x });
    if (typeof result !== 'number' || !isFinite(result)) {
      throw new Error(`f(${x}) is not a finite number.`);
    }
    return result;
  }

  /**
   * Samples the curve at evenly spaced points between the bounds.
   * Points where f(x) cannot be evaluated are skipped.
   * @returns Array of (x, y) curve points.
   */
  private sampleCurve(): CurvePoint[] {
    const points: CurvePoint[] = [];
    const range = this.to - this.from;
    for (let i = 0; i <= IntegralModel.CURVE_SAMPLE_COUNT; i++) {
      const x = this.from + (i / IntegralModel.CURVE_SAMPLE_COUNT) * range;
      try {
        const y = this.evaluateAt(x);
        points.push({ x, y });
      } catch {
        // Skip unevaluable points (discontinuities, domain errors, etc.)
      }
    }
    return points;
  }
}
