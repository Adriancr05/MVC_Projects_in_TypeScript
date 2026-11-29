/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc CoordinateMapper — converts positions in metres to canvas pixels.
 */

import { Point2D } from '../model/Projectile.js';

/** A point in canvas pixel space. */
export interface CanvasPoint {
  px: number;
  py: number;
}

/** Shared margins and the metres → pixels conversion used by every canvas sub-renderer. */
export class CoordinateMapper {
  static readonly MARGIN_LEFT = 60;
  static readonly MARGIN_RIGHT = 40;
  static readonly MARGIN_TOP = 40;
  static readonly MARGIN_BOTTOM = 40;

  /**
   * Converts a position in metres to canvas CSS pixels (origin at the bottom-left margin).
   * @param point - Position in metres.
   * @param scale - Pixels per metre.
   * @param canvasHeight - Canvas height in CSS pixels.
   * @returns Pixel coordinates.
   */
  static toCanvas(point: Point2D, scale: number, canvasHeight: number): CanvasPoint {
    return {
      px: CoordinateMapper.MARGIN_LEFT + point.x * scale,
      py: canvasHeight - CoordinateMapper.MARGIN_BOTTOM - point.y * scale,
    };
  }
}
