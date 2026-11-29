/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc ProjectileState — data types shared by the model, the view and the controller.
 */

import { Point2D } from './Projectile.js';

/** Parameters chosen by the user for one launch. */
export interface LaunchParams {
  /** Launch height in metres. */
  initialHeight: number;
  /** Launch speed in m/s. */
  initialSpeed: number;
  /** Launch angle in degrees above the horizontal. */
  angleDegrees: number;
  /** Whether the trajectory is drawn. */
  drawTrajectory: boolean;
  /** CSS colour of this launch. */
  color: string;
}

/** A completed launch kept on the canvas. */
export interface LaunchData {
  path: readonly Point2D[];
  color: string;
  drawTrajectory: boolean;
}

/** Results of a launch, shown once the projectile lands. */
export interface LaunchSummary {
  /** Flight time in seconds. */
  time: number;
  /** Horizontal distance in metres. */
  range: number;
  /** Maximum height in metres. */
  maxHeight: number;
}

/** The most recent launch (in flight or just landed). */
export interface FlightData {
  params: LaunchParams;
  path: readonly Point2D[];
  position: Point2D;
}

/** Immutable snapshot of the simulation passed to the view. */
export interface ProjectileState {
  /** Drawing scale in pixels per metre. */
  scale: number;
  /** Completed launches. */
  launches: readonly LaunchData[];
  /** Most recent launch, or `null` before the first one. */
  flight: FlightData | null;
  /** Results of the most recent landed launch, or `null` while in flight. */
  summary: LaunchSummary | null;
  /** Whether a projectile is currently in the air. */
  inFlight: boolean;
}
