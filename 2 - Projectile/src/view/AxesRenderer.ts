/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc AxesRenderer — draws the grid, the axes, tick marks and axis labels.
 */

import { CoordinateMapper } from './CoordinateMapper.js';

/** View sub-renderer that draws the coordinate system in metres. */
export class AxesRenderer {
  private static readonly AXIS_COLOR = '#90fb86';
  private static readonly GRID_COLOR = '#21262d';
  private static readonly LABEL_COLOR = '#8b949e';

  /**
   * Draws the complete axes system.
   * @param context - 2D rendering context.
   * @param width - Canvas width in CSS pixels.
   * @param height - Canvas height in CSS pixels.
   * @param scale - Pixels per metre.
   */
  render(context: CanvasRenderingContext2D, width: number, height: number, scale: number): void {
    this.drawGrid(context, width, height, scale);
    this.drawAxes(context, width, height);
    this.drawTickMarks(context, width, height, scale);
    this.drawAxisLabels(context, width, height);
  }

  /**
   * Returns a "nice" tick interval (1, 2, 2.5 or 5 times a power of ten).
   * @param scale - Pixels per metre.
   * @param pixels - Available pixels along the axis.
   * @returns Tick interval in metres.
   */
  private niceTickInterval(scale: number, pixels: number): number {
    const rawInterval = pixels / scale / 8;
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawInterval)));
    for (const nice of [1, 2, 2.5, 5, 10]) {
      if (nice * magnitude >= rawInterval) return nice * magnitude;
    }
    return 10 * magnitude;
  }

  /**
   * Draws faint grid lines.
   * @param context - 2D rendering context.
   * @param width - Canvas width in CSS pixels.
   * @param height - Canvas height in CSS pixels.
   * @param scale - Pixels per metre.
   */
  private drawGrid(context: CanvasRenderingContext2D, width: number, height: number, scale: number): void {
    const left = CoordinateMapper.MARGIN_LEFT;
    const bottom = height - CoordinateMapper.MARGIN_BOTTOM;
    const tick = this.niceTickInterval(scale, width);
    context.save();
    context.strokeStyle = AxesRenderer.GRID_COLOR;
    context.lineWidth = 1;
    context.beginPath();
    for (let px = left; px <= width; px += tick * scale) {
      context.moveTo(px, 0);
      context.lineTo(px, bottom);
    }
    for (let py = bottom; py >= 0; py -= tick * scale) {
      context.moveTo(left, py);
      context.lineTo(width, py);
    }
    context.stroke();
    context.restore();
  }

  /**
   * Draws the x and y axis lines.
   * @param context - 2D rendering context.
   * @param width - Canvas width in CSS pixels.
   * @param height - Canvas height in CSS pixels.
   */
  private drawAxes(context: CanvasRenderingContext2D, width: number, height: number): void {
    const left = CoordinateMapper.MARGIN_LEFT;
    const bottom = height - CoordinateMapper.MARGIN_BOTTOM;
    context.save();
    context.strokeStyle = AxesRenderer.AXIS_COLOR;
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(left, bottom);
    context.lineTo(width - 20, bottom);
    context.moveTo(left, bottom);
    context.lineTo(left, 20);
    context.stroke();
    context.restore();
  }

  /**
   * Draws tick marks and numeric labels on both axes.
   * @param context - 2D rendering context.
   * @param width - Canvas width in CSS pixels.
   * @param height - Canvas height in CSS pixels.
   * @param scale - Pixels per metre.
   */
  private drawTickMarks(context: CanvasRenderingContext2D, width: number, height: number, scale: number): void {
    const left = CoordinateMapper.MARGIN_LEFT;
    const bottom = height - CoordinateMapper.MARGIN_BOTTOM;
    context.save();
    context.strokeStyle = AxesRenderer.AXIS_COLOR;
    context.fillStyle = AxesRenderer.LABEL_COLOR;
    context.lineWidth = 1.5;
    context.font = '11px "Courier New", monospace';

    context.textAlign = 'center';
    const xTick = this.niceTickInterval(scale, width - left - 40);
    for (let metres = 0; left + metres * scale <= width - 20; metres += xTick) {
      const px = left + metres * scale;
      context.beginPath();
      context.moveTo(px, bottom);
      context.lineTo(px, bottom + 5);
      context.stroke();
      context.fillText(this.format(metres), px, bottom + 16);
    }

    context.textAlign = 'right';
    const yTick = this.niceTickInterval(scale, bottom - 20);
    for (let metres = 0; bottom - metres * scale >= 20; metres += yTick) {
      const py = bottom - metres * scale;
      context.beginPath();
      context.moveTo(left - 5, py);
      context.lineTo(left, py);
      context.stroke();
      context.fillText(this.format(metres), left - 8, py + 4);
    }
    context.restore();
  }

  /**
   * Draws the axis titles "x (m)" and "y (m)".
   * @param context - 2D rendering context.
   * @param width - Canvas width in CSS pixels.
   * @param height - Canvas height in CSS pixels.
   */
  private drawAxisLabels(context: CanvasRenderingContext2D, width: number, height: number): void {
    context.save();
    context.font = '12px "Courier New", monospace';
    context.fillStyle = AxesRenderer.LABEL_COLOR;
    context.textAlign = 'center';
    context.fillText('x (m)', width / 2, height - 6);
    context.translate(14, height / 2);
    context.rotate(-Math.PI / 2);
    context.fillText('y (m)', 0, 0);
    context.restore();
  }

  /**
   * Formats a tick value without unnecessary decimals.
   * @param value - Value in metres.
   * @returns Short string representation.
   */
  private format(value: number): string {
    return parseFloat(value.toPrecision(4)).toString();
  }
}
