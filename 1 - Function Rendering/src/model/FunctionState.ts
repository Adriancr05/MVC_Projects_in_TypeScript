/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc FunctionState — immutable snapshot passed from the model to the view.
 */

import { Viewport } from './Viewport.js';

/** A sampled point of the curve in mathematical coordinates. */
export interface CurvePoint {
  x: number;
  y: number;
}

/** Immutable snapshot of everything the view needs to draw the plot. */
export interface FunctionState {
  /** Expression of the plotted function, used as the legend label. */
  readonly label: string;
  /** Visible window of the mathematical plane. */
  readonly viewport: Viewport;
  /** Sampled curve; `null` marks a point where the function is undefined. */
  readonly samples: readonly (CurvePoint | null)[];
  /** Message describing why the last expression was rejected, or `null`. */
  readonly error: string | null;
}
