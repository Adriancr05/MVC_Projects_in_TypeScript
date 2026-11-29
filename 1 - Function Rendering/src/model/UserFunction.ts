/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc UserFunction — function parsed at runtime from a user-typed expression.
 */

import { compile, EvalFunction } from 'mathjs';
import { MathFunction } from './MathFunction.js';

/** A mathematical function whose expression is typed by the user and parsed with mathjs. */
export class UserFunction implements MathFunction {
  private readonly compiled: EvalFunction;

  /**
   * Parses and validates a mathjs expression in terms of `x`.
   * @param expression - Expression such as `"x^2 - 3"` or `"sin(x) / x"`.
   * @throws Error if the expression has a syntax error or uses unknown symbols.
   */
  constructor(private readonly expression: string) {
    this.compiled = compile(expression);
    // Evaluating once reveals unknown symbols or functions (e.g. "y + 1").
    this.compiled.evaluate({ x: 1 });
  }

  /**
   * Evaluates the expression.
   * @param x - Value of the independent variable.
   * @returns The value f(x), or `NaN` if the result is not a real number.
   */
  evaluate(x: number): number {
    try {
      const result: unknown = this.compiled.evaluate({ x });
      return typeof result === 'number' ? result : NaN;
    } catch {
      return NaN;
    }
  }

  /**
   * Returns the legend label.
   * @returns The expression exactly as the user typed it.
   */
  getLabel(): string {
    return this.expression;
  }
}
