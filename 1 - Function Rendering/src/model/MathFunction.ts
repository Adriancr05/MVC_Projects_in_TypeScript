/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc MathFunction — contract shared by every function that can be plotted.
 */

/**
 * A real-valued function of one real variable that can be plotted.
 * Implementations are interchangeable strategies consumed by `FunctionModel`.
 */
export interface MathFunction {
  /**
   * Evaluates the function at the given value.
   * @param x - Value of the independent variable.
   * @returns The value f(x), or `NaN` where the function is undefined.
   */
  evaluate(x: number): number;

  /**
   * Returns the human-readable expression shown in the plot legend.
   * @returns The expression of the function, e.g. `"sin(x)"`.
   */
  getLabel(): string;
}
