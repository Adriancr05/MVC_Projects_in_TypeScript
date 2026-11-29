/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 22 2026
 * @desc CurveRenderer — draws the background grid and the Lissajous curve.
 */

import { Point2D } from '../model/LissajousState.js';

/** View sub-renderer that owns the drawing canvas. */
export class CurveRenderer {
  private static readonly BACKGROUND = '#111111';
  private static readonly GRID_COLOR = '#21262d';
  private static readonly AXIS_COLOR = '#30363d';
  private static readonly CURVE_COLOR = '#90fb86';
  private static readonly GRID_STEP = 10;

  /** Canvas element of the drawing. */
  readonly element: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;

  /**
   * Creates the canvas.
   * @throws Error if the canvas has no 2D context.
   */
  constructor() {
    this.element = document.createElement('canvas');
    const context = this.element.getContext('2d');
    if (!context) throw new Error('Unable to obtain a 2D rendering context.');
    this.context = context;
  }

  /** Matches the canvas buffer to its CSS size at the current device pixel ratio. */
  resize(): void {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.element.getBoundingClientRect();
    this.element.width = Math.round(rect.width * dpr);
    this.element.height = Math.round(rect.height * dpr);
    this.context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /**
   * Clears the canvas and draws the grid and the curve centred on the canvas.
   * @param curve - Points relative to the centre (y grows upwards).
   */
  render(curve: readonly Point2D[]): void {
    const { width, height } = this.element.getBoundingClientRect();
    this.context.fillStyle = CurveRenderer.BACKGROUND;
    this.context.fillRect(0, 0, width, height);
    this.drawGrid(width, height);
    this.drawCurve(curve, width, height);
  }

  /**
   * Draws a fine grid every 10 px from the centre, with a stronger line every 100 px.
   * @param width - Canvas width in CSS pixels.
   * @param height - Canvas height in CSS pixels.
   */
  private drawGrid(width: number, height: number): void {
    const context = this.context;
    const step = CurveRenderer.GRID_STEP;
    const centerX = width / 2;
    const centerY = height / 2;
    context.save();
    for (let offset = 0, count = 0; offset <= Math.max(centerX, centerY); offset += step, count++) {
      const major = count % 10 === 0;
      context.strokeStyle = major ? CurveRenderer.AXIS_COLOR : CurveRenderer.GRID_COLOR;
      context.lineWidth = major ? 1 : 0.5;
      context.beginPath();
      for (const x of [centerX - offset, centerX + offset]) {
        context.moveTo(x, 0);
        context.lineTo(x, height);
      }
      for (const y of [centerY - offset, centerY + offset]) {
        context.moveTo(0, y);
        context.lineTo(width, y);
      }
      context.stroke();
    }
    context.restore();
  }

  /**
   * Draws the curve as a closed polyline.
   * @param curve - Points relative to the centre (y grows upwards).
   * @param width - Canvas width in CSS pixels.
   * @param height - Canvas height in CSS pixels.
   */
  private drawCurve(curve: readonly Point2D[], width: number, height: number): void {
    if (curve.length < 2) return;
    const context = this.context;
    context.save();
    context.translate(width / 2, height / 2);
    context.strokeStyle = CurveRenderer.CURVE_COLOR;
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(curve[0].x, -curve[0].y);
    for (let i = 1; i < curve.length; i++) context.lineTo(curve[i].x, -curve[i].y);
    context.stroke();
    context.restore();
  }
}
