/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc Viewport — mathematical coordinate window and world ↔ canvas mapping.
 */

/** A point in canvas pixel space. */
export interface CanvasPoint {
  /** Horizontal pixel position. */
  px: number;
  /** Vertical pixel position (grows downwards). */
  py: number;
}

/** The rectangular window of the mathematical plane that is visible on the canvas. */
export class Viewport {
  /**
   * Creates a new viewport.
   * @param xMin - Left boundary of the x-axis.
   * @param xMax - Right boundary of the x-axis.
   * @param yMin - Bottom boundary of the y-axis.
   * @param yMax - Top boundary of the y-axis.
   * @throws Error if a minimum is not strictly lower than its maximum.
   */
  constructor(
    private xMin: number,
    private xMax: number,
    private yMin: number,
    private yMax: number,
  ) {
    this.setBounds(xMin, xMax, yMin, yMax);
  }

  /** @returns The left x boundary. */
  getXMin(): number { return this.xMin; }

  /** @returns The right x boundary. */
  getXMax(): number { return this.xMax; }

  /** @returns The bottom y boundary. */
  getYMin(): number { return this.yMin; }

  /** @returns The top y boundary. */
  getYMax(): number { return this.yMax; }

  /**
   * Replaces the four boundaries of the window.
   * @param xMin - Left boundary of the x-axis.
   * @param xMax - Right boundary of the x-axis.
   * @param yMin - Bottom boundary of the y-axis.
   * @param yMax - Top boundary of the y-axis.
   * @throws Error if a minimum is not strictly lower than its maximum.
   */
  setBounds(xMin: number, xMax: number, yMin: number, yMax: number): void {
    if (!(xMin < xMax) || !(yMin < yMax)) {
      throw new Error('Each minimum must be lower than its maximum.');
    }
    this.xMin = xMin;
    this.xMax = xMax;
    this.yMin = yMin;
    this.yMax = yMax;
  }

  /**
   * Converts a point of the mathematical plane to canvas pixel coordinates.
   * @param worldX - Mathematical x coordinate.
   * @param worldY - Mathematical y coordinate.
   * @param canvasWidth - Canvas width in pixels.
   * @param canvasHeight - Canvas height in pixels.
   * @returns The corresponding pixel coordinates.
   */
  toCanvas(worldX: number, worldY: number, canvasWidth: number, canvasHeight: number): CanvasPoint {
    const px = ((worldX - this.xMin) / (this.xMax - this.xMin)) * canvasWidth;
    const py = canvasHeight - ((worldY - this.yMin) / (this.yMax - this.yMin)) * canvasHeight;
    return { px, py };
  }

  /**
   * Converts a canvas pixel x coordinate back to the mathematical x value.
   * @param px - Pixel x coordinate.
   * @param canvasWidth - Canvas width in pixels.
   * @returns The corresponding mathematical x value.
   */
  toWorldX(px: number, canvasWidth: number): number {
    return this.xMin + (px / canvasWidth) * (this.xMax - this.xMin);
  }

  /**
   * Converts a canvas pixel y coordinate back to the mathematical y value.
   * @param py - Pixel y coordinate.
   * @param canvasHeight - Canvas height in pixels.
   * @returns The corresponding mathematical y value.
   */
  toWorldY(py: number, canvasHeight: number): number {
    return this.yMin + ((canvasHeight - py) / canvasHeight) * (this.yMax - this.yMin);
  }
}
