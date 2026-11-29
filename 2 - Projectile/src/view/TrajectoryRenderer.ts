/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc TrajectoryRenderer — draws trajectories and the projectile itself.
 */

import { Point2D } from '../model/Projectile.js';
import { CoordinateMapper } from './CoordinateMapper.js';

/** View sub-renderer that draws dashed trajectories and the projectile ball. */
export class TrajectoryRenderer {
  private static readonly BALL_RADIUS = 8;

  /**
   * Draws a dashed polyline through every point of a path.
   * @param context - 2D rendering context.
   * @param path - Positions in metres.
   * @param color - Line colour.
   * @param scale - Pixels per metre.
   * @param canvasHeight - Canvas height in CSS pixels.
   */
  drawPath(
    context: CanvasRenderingContext2D,
    path: readonly Point2D[],
    color: string,
    scale: number,
    canvasHeight: number,
  ): void {
    if (path.length < 2) return;
    context.save();
    context.strokeStyle = color;
    context.lineWidth = 1.5;
    context.setLineDash([4, 3]);
    context.beginPath();
    path.forEach((point, index) => {
      const { px, py } = CoordinateMapper.toCanvas(point, scale, canvasHeight);
      if (index === 0) context.moveTo(px, py);
      else context.lineTo(px, py);
    });
    context.stroke();
    context.restore();
  }

  /**
   * Draws the projectile as a filled circle.
   * @param context - 2D rendering context.
   * @param position - Position in metres.
   * @param color - Fill colour.
   * @param scale - Pixels per metre.
   * @param canvasHeight - Canvas height in CSS pixels.
   */
  drawBall(
    context: CanvasRenderingContext2D,
    position: Point2D,
    color: string,
    scale: number,
    canvasHeight: number,
  ): void {
    const { px, py } = CoordinateMapper.toCanvas(position, scale, canvasHeight);
    context.save();
    context.fillStyle = color;
    context.beginPath();
    context.arc(px, py, TrajectoryRenderer.BALL_RADIUS, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
}
