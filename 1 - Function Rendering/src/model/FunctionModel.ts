/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc FunctionModel — holds the plotted function and the viewport, and samples the curve.
 */

import { Viewport } from './Viewport.js';
import { UserFunction } from './UserFunction.js';
import { MathFunction } from './MathFunction.js';
import { HardcodedFunction } from './HardcodedFunction.js';
import { CurvePoint, FunctionState } from './FunctionState.js';

/** Model of the Function Rendering application. */
export class FunctionModel {
  /** Number of intervals used to approximate the curve. */
  static readonly SAMPLE_COUNT = 1000;

  private readonly viewport: Viewport = new Viewport(-10, 10, -5, 5);
  private currentFunction: MathFunction = new HardcodedFunction('sin(x)', Math.sin);
  private error: string | null = null;

  /**
   * Replaces the plotted function with one parsed from the given expression.
   * If the expression is invalid the current function is kept and an error is stored.
   * @param expression - Expression in terms of `x`, e.g. `"x^2 - 3"`.
   * @returns `true` if the function was replaced, `false` otherwise.
   */
  setExpression(expression: string): boolean {
    const trimmed = expression.trim();
    if (trimmed === '') {
      this.error = 'Type an expression in terms of x.';
      return false;
    }
    try {
      this.currentFunction = new UserFunction(trimmed);
      this.error = null;
      return true;
    } catch (error) {
      this.error = error instanceof Error ? error.message : String(error);
      return false;
    }
  }

  /**
   * Changes the visible window of the mathematical plane.
   * @param xMin - Left boundary of the x-axis.
   * @param xMax - Right boundary of the x-axis.
   * @param yMin - Bottom boundary of the y-axis.
   * @param yMax - Top boundary of the y-axis.
   */
  setViewport(xMin: number, xMax: number, yMin: number, yMax: number): void {
    this.viewport.setBounds(xMin, xMax, yMin, yMax);
  }

  /**
   * Returns a snapshot of the current state, sampling the curve across the viewport.
   * @returns Immutable {@link FunctionState}.
   */
  getState(): FunctionState {
    return {
      label: this.currentFunction.getLabel(),
      viewport: this.viewport,
      samples: this.sampleCurve(),
      error: this.error,
    };
  }

  /**
   * Samples the current function at evenly spaced x values.
   * @returns `SAMPLE_COUNT + 1` points; `null` where f(x) is not finite.
   */
  private sampleCurve(): (CurvePoint | null)[] {
    const xMin = this.viewport.getXMin();
    const step = (this.viewport.getXMax() - xMin) / FunctionModel.SAMPLE_COUNT;
    const samples: (CurvePoint | null)[] = [];
    for (let i = 0; i <= FunctionModel.SAMPLE_COUNT; i++) {
      const x = xMin + i * step;
      const y = this.currentFunction.evaluate(x);
      samples.push(Number.isFinite(y) ? { x, y } : null);
    }
    return samples;
  }
}
