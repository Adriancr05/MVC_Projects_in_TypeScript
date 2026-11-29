/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 12 2026
 * @desc IntegralState — data types shared by the model, the view and the controller.
 */

/** Corner points and area of a single trapezoid. */
export interface TrapezoidData {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  area: number;
}

/** A single (x, y) point of the function curve. */
export interface CurvePoint {
  x: number;
  y: number;
}

/** Values typed by the user in the controls. */
export interface IntegralInput {
  expression: string;
  from: number;
  to: number;
  steps: number;
}

/** Immutable snapshot of the calculator passed to the view. */
export interface IntegralState extends IntegralInput {
  /** Approximated integral, or `null` if it could not be computed. */
  result: number | null;
  /** Reason why the integral could not be computed, or `null`. */
  error: string | null;
  /** The n trapezoids that approximate the area. */
  trapezoids: TrapezoidData[];
  /** Densely sampled curve used for drawing. */
  curvePoints: CurvePoint[];
}
