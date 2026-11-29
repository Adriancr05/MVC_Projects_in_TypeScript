/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc CurveRenderer — draws the sampled curve and its legend.
 */

import { Viewport } from '../model/Viewport.js';
import { CurvePoint } from '../model/FunctionState.js';

/** Visual options accepted by {@link CurveRenderer}. */
export interface CurveRendererOptions {
  curveColor?: string;
  lineWidth?: number;
  legendColor?: string;
}

/** View sub-renderer that draws the curve of the plotted function. */
export class CurveRenderer {
  private readonly curveColor: string;
  private readonly lineWidth: number;
  private readonly legendColor: string;

  /**
   * Creates a new curve renderer.
   * @param options - Optional visual customisation.
   */
  constructor(options: CurveRendererOptions = {}) {
    this.curveColor = options.curveColor ?? '#90fb86';
    this.lineWidth = options.lineWidth ?? 2;
    this.legendColor = options.legendColor ?? '#e6edf3';
  }

  /**
   * Draws the curve and the legend.
   * @param context - 2D context of the target canvas.
   * @param viewport - Visible window of the mathematical plane.
   * @param samples - Sampled points; `null` lifts the pen (discontinuity).
   * @param label - Expression of the function shown in the legend.
   * @param width - Drawing width in CSS pixels.
   * @param height - Drawing height in CSS pixels.
   */
  render(
    context: CanvasRenderingContext2D,
    viewport: Viewport,
    samples: readonly (CurvePoint | null)[],
    label: string,
    width: number,
    height: number,
  ): void {
    this.drawCurve(context, viewport, samples, width, height);
    this.drawLegend(context, label);
  }

  /**
   * Joins consecutive defined samples with straight segments.
   * @param context - 2D rendering context.
   * @param viewport - Visible window of the mathematical plane.
   * @param samples - Sampled points.
   * @param width - Drawing width in CSS pixels.
   * @param height - Drawing height in CSS pixels.
   */
  private drawCurve(
    context: CanvasRenderingContext2D,
    viewport: Viewport,
    samples: readonly (CurvePoint | null)[],
    width: number,
    height: number,
  ): void {
    context.save();
    context.strokeStyle = this.curveColor;
    context.lineWidth = this.lineWidth;
    context.lineJoin = 'round';
    context.beginPath();
    let penDown = false;
    for (const point of samples) {
      if (point === null) {
        penDown = false;
        continue;
      }
      const { px, py } = viewport.toCanvas(point.x, point.y, width, height);
      if (penDown) {
        context.lineTo(px, py);
      } else {
        context.moveTo(px, py);
        penDown = true;
      }
    }
    context.stroke();
    context.restore();
  }

  /**
   * Draws a colour swatch followed by `f(x) = <label>` in the top-left corner.
   * @param context - 2D rendering context.
   * @param label - Expression of the function.
   */
  private drawLegend(context: CanvasRenderingContext2D, label: string): void {
    const margin = 16;
    const swatchSize = 14;
    context.save();
    context.fillStyle = this.curveColor;
    context.fillRect(margin, margin, swatchSize, swatchSize);
    context.fillStyle = this.legendColor;
    context.font = 'bold 16px "Courier New", monospace';
    context.textBaseline = 'top';
    context.fillText(`f(x) = ${label}`, margin + swatchSize + 8, margin - 1);
    context.restore();
  }
}
