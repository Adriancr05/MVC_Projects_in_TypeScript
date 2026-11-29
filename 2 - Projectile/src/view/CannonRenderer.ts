/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc CannonRenderer — draws the arrow that marks the launch point and direction.
 */

import { CoordinateMapper } from './CoordinateMapper.js';

/** View sub-renderer that draws the cannon arrow. */
export class CannonRenderer {
  private static readonly SHAFT_LENGTH = 30;
  private static readonly HEAD_LENGTH = 10;
  private static readonly HEAD_ANGLE = 0.35;

  /**
   * Draws an arrow at the launch origin pointing in the launch direction.
   * @param context - 2D rendering context.
   * @param heightM - Launch height in metres.
   * @param angleDeg - Launch angle in degrees above the horizontal.
   * @param scale - Pixels per metre.
   * @param canvasHeight - Canvas height in CSS pixels.
   * @param color - Colour of this launch.
   */
  render(
    context: CanvasRenderingContext2D,
    heightM: number,
    angleDeg: number,
    scale: number,
    canvasHeight: number,
    color: string,
  ): void {
    const origin = CoordinateMapper.toCanvas({ x: 0, y: heightM }, scale, canvasHeight);
    const radians = (angleDeg * Math.PI) / 180;
    const endX = origin.px + Math.cos(radians) * CannonRenderer.SHAFT_LENGTH;
    const endY = origin.py - Math.sin(radians) * CannonRenderer.SHAFT_LENGTH;
    const head = CannonRenderer.HEAD_LENGTH;
    const spread = CannonRenderer.HEAD_ANGLE;

    context.save();
    context.strokeStyle = color;
    context.fillStyle = color;
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(origin.px, origin.py);
    context.lineTo(endX, endY);
    context.stroke();

    context.beginPath();
    context.moveTo(endX, endY);
    context.lineTo(endX - head * Math.cos(radians - spread), endY + head * Math.sin(radians - spread));
    context.lineTo(endX - head * Math.cos(radians + spread), endY + head * Math.sin(radians + spread));
    context.closePath();
    context.fill();
    context.restore();
  }
}
