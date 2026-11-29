/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 12 2026
 * @desc CanvasRenderer — draws the function curve, the trapezoids and the axes.
 */

import { IntegralState } from '../model/IntegralState.js';

/** View sub-renderer that owns the drawing canvas. */
export class CanvasRenderer {
  private static readonly PAD = 55;
  private static readonly BACKGROUND = '#161616';
  private static readonly ACCENT = '#90fb86';
  private static readonly TRAPEZOID_FILL = 'rgba(144, 251, 134, 0.18)';
  private static readonly CURVE_COLOR = '#e6edf3';
  private static readonly AXIS_COLOR = '#8b949e';

  /** Wrapper element that sizes the canvas. */
  readonly element: HTMLDivElement;
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private lastState: IntegralState | null = null;

  /**
   * Creates the canvas and keeps its resolution in sync with its displayed size.
   * @throws Error if the canvas has no 2D context.
   */
  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'canvas-wrapper';
    this.canvas = document.createElement('canvas');
    this.element.appendChild(this.canvas);
    const context = this.canvas.getContext('2d');
    if (!context) throw new Error('Unable to obtain a 2D rendering context.');
    this.context = context;
    new ResizeObserver(() => this.resize()).observe(this.element);
  }

  /**
   * Redraws the canvas from the given state.
   * @param state - Latest state from the model.
   */
  draw(state: IntegralState): void {
    this.lastState = state;
    const { width, height } = this.canvas.getBoundingClientRect();
    const context = this.context;
    const pad = CanvasRenderer.PAD;
    context.fillStyle = CanvasRenderer.BACKGROUND;
    context.fillRect(0, 0, width, height);
    if (state.curvePoints.length < 2) return;

    // Coordinate ranges (always include y = 0 so the trapezoids have a base).
    const allY = state.curvePoints.map((point) => point.y);
    let yMin = Math.min(0, ...allY);
    let yMax = Math.max(0, ...allY);
    const yPad = (yMax - yMin) * 0.18 || 1;
    yMin -= yPad;
    yMax += yPad;
    const xMin = Math.min(state.from, state.to);
    const xMax = Math.max(state.from, state.to);
    const xRange = xMax - xMin || 1;
    const yRange = yMax - yMin || 1;
    const toCanvasX = (x: number): number => pad + ((x - xMin) / xRange) * (width - 2 * pad);
    const toCanvasY = (y: number): number => height - pad - ((y - yMin) / yRange) * (height - 2 * pad);
    const yZero = toCanvasY(0);

    // Trapezoids
    context.lineWidth = 1.5;
    for (const trapezoid of state.trapezoids) {
      context.beginPath();
      context.moveTo(toCanvasX(trapezoid.x0), yZero);
      context.lineTo(toCanvasX(trapezoid.x0), toCanvasY(trapezoid.y0));
      context.lineTo(toCanvasX(trapezoid.x1), toCanvasY(trapezoid.y1));
      context.lineTo(toCanvasX(trapezoid.x1), yZero);
      context.closePath();
      context.fillStyle = CanvasRenderer.TRAPEZOID_FILL;
      context.fill();
      context.strokeStyle = CanvasRenderer.ACCENT;
      context.stroke();
    }

    // Axes (the y-axis only when x = 0 is visible)
    context.strokeStyle = CanvasRenderer.AXIS_COLOR;
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(pad, yZero);
    context.lineTo(width - pad, yZero);
    if (xMin <= 0 && xMax >= 0) {
      context.moveTo(toCanvasX(0), pad);
      context.lineTo(toCanvasX(0), height - pad);
    }
    context.stroke();

    // Function curve
    context.strokeStyle = CanvasRenderer.CURVE_COLOR;
    context.lineWidth = 2;
    context.beginPath();
    state.curvePoints.forEach((point, index) => {
      if (index === 0) context.moveTo(toCanvasX(point.x), toCanvasY(point.y));
      else context.lineTo(toCanvasX(point.x), toCanvasY(point.y));
    });
    context.stroke();

    this.drawTicks(xMin, xMax, yMin, yMax, width, height, toCanvasX, toCanvasY, yZero);
  }

  /** Matches the canvas buffer to its CSS size at the current device pixel ratio and redraws. */
  private resize(): void {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = Math.round(rect.width * dpr);
    this.canvas.height = Math.round(rect.height * dpr);
    this.context.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (this.lastState) this.draw(this.lastState);
  }

  /**
   * Draws labelled tick marks on both axes.
   * @param xMin - Minimum x value in math space.
   * @param xMax - Maximum x value in math space.
   * @param yMin - Minimum y value in math space.
   * @param yMax - Maximum y value in math space.
   * @param width - Canvas width in CSS pixels.
   * @param height - Canvas height in CSS pixels.
   * @param toCanvasX - Maps math x to canvas x.
   * @param toCanvasY - Maps math y to canvas y.
   * @param yZero - Canvas y coordinate of y = 0.
   */
  private drawTicks(
    xMin: number, xMax: number,
    yMin: number, yMax: number,
    width: number, height: number,
    toCanvasX: (x: number) => number,
    toCanvasY: (y: number) => number,
    yZero: number,
  ): void {
    const context = this.context;
    const pad = CanvasRenderer.PAD;
    context.fillStyle = CanvasRenderer.AXIS_COLOR;
    context.strokeStyle = CanvasRenderer.AXIS_COLOR;
    context.lineWidth = 1;
    context.font = '11px "Courier New", monospace';

    context.textAlign = 'center';
    context.textBaseline = 'top';
    for (const tick of this.generateTicks(xMin, xMax, 6)) {
      const x = toCanvasX(tick);
      if (x < pad || x > width - pad) continue;
      context.beginPath();
      context.moveTo(x, yZero - 4);
      context.lineTo(x, yZero + 4);
      context.stroke();
      context.fillText(tick.toFixed(2), x, yZero + 6);
    }

    context.textAlign = 'right';
    context.textBaseline = 'middle';
    for (const tick of this.generateTicks(yMin, yMax, 6)) {
      const y = toCanvasY(tick);
      if (y < pad || y > height - pad) continue;
      context.beginPath();
      context.moveTo(pad - 4, y);
      context.lineTo(pad + 4, y);
      context.stroke();
      context.fillText(tick.toFixed(2), pad - 7, y);
    }
  }

  /**
   * Produces evenly spaced tick values covering [min, max].
   * @param min - Minimum value.
   * @param max - Maximum value.
   * @param count - Number of intervals (ticks = count + 1).
   * @returns Tick values.
   */
  private generateTicks(min: number, max: number, count: number): number[] {
    const step = (max - min) / count;
    return Array.from({ length: count + 1 }, (_, i) => min + i * step);
  }
}
