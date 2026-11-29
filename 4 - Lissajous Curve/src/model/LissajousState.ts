/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 22 2026
 * @desc LissajousState — data types shared by the model, the view and the controller.
 */

/** A point of the curve in pixels relative to the centre of the canvas (y grows upwards). */
export interface Point2D {
  x: number;
  y: number;
}

/** Parameters of the curve x(t) = A·sin(a·t + φ·π), y(t) = B·sin(b·t). */
export interface CurveParams {
  /** Horizontal amplitude A in pixels. */
  amplitudeX: number;
  /** Vertical amplitude B in pixels. */
  amplitudeY: number;
  /** Horizontal frequency a. */
  frequencyX: number;
  /** Vertical frequency b. */
  frequencyY: number;
  /** Phase shift φ in multiples of π radians. */
  phaseShift: number;
}

/** Name of one curve parameter. */
export type CurveParamName = keyof CurveParams;

/** Immutable snapshot of the curve passed to the view. */
export interface LissajousState {
  /** Parameters chosen by the user. */
  params: Readonly<CurveParams>;
  /** Current phase including the animation offset, in multiples of π radians, wrapped to [0, 2). */
  animatedPhase: number;
  /** Sampled points of the curve. */
  curve: readonly Point2D[];
  /** Whether the phase is being animated. */
  animating: boolean;
}
