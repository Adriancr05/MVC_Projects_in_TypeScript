/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc HardcodedFunction — function whose formula is fixed in the source code.
 */

import { MathFunction } from './MathFunction.js';

/** A mathematical function whose formula is hard-wired at construction time. */
export class HardcodedFunction implements MathFunction {
  /**
   * Creates a new hard-coded function.
   * @param label - Expression shown in the legend, e.g. `"sin(x)"`.
   * @param formula - Arrow function that computes y from x.
   */
  constructor(
    private readonly label: string,
    private readonly formula: (x: number) => number,
  ) {}

  /**
   * Evaluates the hard-wired formula.
   * @param x - Value of the independent variable.
   * @returns The value f(x).
   */
  evaluate(x: number): number {
    return this.formula(x);
  }

  /**
   * Returns the legend label.
   * @returns The label given at construction time.
   */
  getLabel(): string {
    return this.label;
  }
}
