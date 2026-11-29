/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc AxisRenderer — draws the grid, the coordinate axes, tick marks and labels.
 */

import { Viewport } from '../model/Viewport.js';

/** Visual options accepted by {@link AxisRenderer}. */
export interface AxisRendererOptions {
  axisColor?: string;
  gridColor?: string;
  labelColor?: string;
  labelFont?: string;
  tickSize?: number;
  tickCount?: number;
}

/** View sub-renderer that draws the Cartesian axes system. */
export class AxisRenderer {
  private readonly axisColor: string;
  private readonly gridColor: string;
  private readonly labelColor: string;
  private readonly labelFont: string;
  private readonly tickSize: number;
  private readonly tickCount: number;

  /**
   * Creates a new axis renderer.
   * @param options - Optional visual customisation (colours, font, tick size and count).
   */
  constructor(options: AxisRendererOptions = {}) {
    this.axisColor = options.axisColor ?? '#e6edf3';
    this.gridColor = options.gridColor ?? '#21262d';
    this.labelColor = options.labelColor ?? '#8b949e';
    this.labelFont = options.labelFont ?? '12px "Courier New", monospace';
    this.tickSize = options.tickSize ?? 6;
    this.tickCount = options.tickCount ?? 10;
  }

  /**
   * Draws the full axes system (grid, axes, ticks and labels).
   * @param context - 2D context of the target canvas.
   * @param viewport - Visible window of the mathematical plane.
   * @param width - Drawing width in CSS pixels.
   * @param height - Drawing height in CSS pixels.
   */
  render(context: CanvasRenderingContext2D, viewport: Viewport, width: number, height: number): void {
    this.drawGrid(context, viewport, width, height);
    this.drawAxes(context, viewport, width, height);
    this.drawXTicks(context, viewport, width, height);
    this.drawYTicks(context, viewport, width, height);
  }

  /**
   * Draws faint dashed grid lines aligned with the tick positions.
   * @param context - 2D rendering context.
   * @param viewport - Visible window of the mathematical plane.
   * @param width - Drawing width in CSS pixels.
   * @param height - Drawing height in CSS pixels.
   */
  private drawGrid(context: CanvasRenderingContext2D, viewport: Viewport, width: number, height: number): void {
    context.save();
    context.strokeStyle = this.gridColor;
    context.lineWidth = 1;
    context.setLineDash([3, 4]);

    const xStep = this.computeStep(viewport.getXMin(), viewport.getXMax());
    for (let x = Math.ceil(viewport.getXMin() / xStep) * xStep; x <= viewport.getXMax(); x += xStep) {
      const { px } = viewport.toCanvas(x, 0, width, height);
      context.beginPath();
      context.moveTo(px, 0);
      context.lineTo(px, height);
      context.stroke();
    }

    const yStep = this.computeStep(viewport.getYMin(), viewport.getYMax());
    for (let y = Math.ceil(viewport.getYMin() / yStep) * yStep; y <= viewport.getYMax(); y += yStep) {
      const { py } = viewport.toCanvas(0, y, width, height);
      context.beginPath();
      context.moveTo(0, py);
      context.lineTo(width, py);
      context.stroke();
    }
    context.restore();
  }

  /**
   * Draws the x-axis (y = 0) and the y-axis (x = 0).
   * @param context - 2D rendering context.
   * @param viewport - Visible window of the mathematical plane.
   * @param width - Drawing width in CSS pixels.
   * @param height - Drawing height in CSS pixels.
   */
  private drawAxes(context: CanvasRenderingContext2D, viewport: Viewport, width: number, height: number): void {
    const origin = viewport.toCanvas(0, 0, width, height);
    context.save();
    context.strokeStyle = this.axisColor;
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(0, origin.py);
    context.lineTo(width, origin.py);
    context.moveTo(origin.px, 0);
    context.lineTo(origin.px, height);
    context.stroke();
    context.restore();
  }

  /**
   * Draws tick marks and numeric labels along the x-axis.
   * @param context - 2D rendering context.
   * @param viewport - Visible window of the mathematical plane.
   * @param width - Drawing width in CSS pixels.
   * @param height - Drawing height in CSS pixels.
   */
  private drawXTicks(context: CanvasRenderingContext2D, viewport: Viewport, width: number, height: number): void {
    const { py: axisY } = viewport.toCanvas(0, 0, width, height);
    const step = this.computeStep(viewport.getXMin(), viewport.getXMax());
    this.prepareLabels(context, 'center', 'top');
    for (let x = Math.ceil(viewport.getXMin() / step) * step; x <= viewport.getXMax(); x += step) {
      if (Math.abs(x) < step * 0.01) continue; // Skip the origin.
      const { px } = viewport.toCanvas(x, 0, width, height);
      context.beginPath();
      context.moveTo(px, axisY - this.tickSize / 2);
      context.lineTo(px, axisY + this.tickSize / 2);
      context.stroke();
      context.fillText(this.formatTick(x), px, axisY + this.tickSize / 2 + 3);
    }
    context.restore();
  }

  /**
   * Draws tick marks and numeric labels along the y-axis.
   * @param context - 2D rendering context.
   * @param viewport - Visible window of the mathematical plane.
   * @param width - Drawing width in CSS pixels.
   * @param height - Drawing height in CSS pixels.
   */
  private drawYTicks(context: CanvasRenderingContext2D, viewport: Viewport, width: number, height: number): void {
    const { px: axisX } = viewport.toCanvas(0, 0, width, height);
    const step = this.computeStep(viewport.getYMin(), viewport.getYMax());
    this.prepareLabels(context, 'right', 'middle');
    for (let y = Math.ceil(viewport.getYMin() / step) * step; y <= viewport.getYMax(); y += step) {
      if (Math.abs(y) < step * 0.01) continue; // Skip the origin.
      const { py } = viewport.toCanvas(0, y, width, height);
      context.beginPath();
      context.moveTo(axisX - this.tickSize / 2, py);
      context.lineTo(axisX + this.tickSize / 2, py);
      context.stroke();
      context.fillText(this.formatTick(y), axisX - this.tickSize / 2 - 4, py);
    }
    context.restore();
  }

  /**
   * Saves the context and configures it for drawing ticks and labels.
   * The caller must call `context.restore()` afterwards.
   * @param context - 2D rendering context.
   * @param align - Horizontal text alignment.
   * @param baseline - Vertical text baseline.
   */
  private prepareLabels(
    context: CanvasRenderingContext2D,
    align: CanvasTextAlign,
    baseline: CanvasTextBaseline,
  ): void {
    context.save();
    context.strokeStyle = this.axisColor;
    context.fillStyle = this.labelColor;
    context.font = this.labelFont;
    context.textAlign = align;
    context.textBaseline = baseline;
    context.lineWidth = 1;
  }

  /**
   * Computes a "nice" tick spacing for an axis range.
   * @param min - Lower boundary of the range.
   * @param max - Upper boundary of the range.
   * @returns A step equal to 1, 2, 5 or 10 times a power of ten.
   */
  private computeStep(min: number, max: number): number {
    const rawStep = (max - min) / this.tickCount;
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const fraction = rawStep / magnitude;
    if (fraction < 1.5) return magnitude;
    if (fraction < 3.5) return 2 * magnitude;
    if (fraction < 7.5) return 5 * magnitude;
    return 10 * magnitude;
  }

  /**
   * Formats a tick value without unnecessary decimals.
   * @param value - Tick value.
   * @returns Short string representation.
   */
  private formatTick(value: number): string {
    return parseFloat(value.toPrecision(4)).toString();
  }
}
