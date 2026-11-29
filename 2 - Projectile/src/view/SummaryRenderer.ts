/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc SummaryRenderer — information canvas with the results of the last launch.
 */

import { ProjectileState } from '../model/ProjectileState.js';

/** View sub-renderer that shows flight time, range and maximum height on its own canvas. */
export class SummaryRenderer {
  /** Canvas element of the information strip. */
  readonly element: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;

  /**
   * Creates the information canvas.
   * @throws Error if the canvas has no 2D context.
   */
  constructor() {
    this.element = document.createElement('canvas');
    this.element.className = 'summary-canvas';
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
   * Draws the summary of the last landed launch, or a hint while there is none.
   * @param state - Current simulation state.
   */
  update(state: ProjectileState): void {
    const { width, height } = this.element.getBoundingClientRect();
    const context = this.context;
    context.fillStyle = '#111111';
    context.fillRect(0, 0, width, height);
    context.textAlign = 'center';

    if (!state.summary) {
      context.font = '12px "Courier New", monospace';
      context.fillStyle = '#8b949e';
      const hint = state.inFlight ? 'In flight…' : 'Set the parameters and press Launch';
      context.fillText(hint, width / 2, height / 2 + 4);
      return;
    }

    const column = width / 3;
    const values = [
      { value: `t = ${state.summary.time.toFixed(2)} s`, label: 'Time' },
      { value: `x = ${state.summary.range.toFixed(1)} m`, label: 'Range' },
      { value: `y = ${state.summary.maxHeight.toFixed(1)} m`, label: 'Max height' },
    ];
    values.forEach(({ value, label }, index) => {
      const centerX = column * (index + 0.5);
      context.font = 'bold 13px "Courier New", monospace';
      context.fillStyle = '#90fb86';
      context.fillText(value, centerX, height / 2 - 4);
      context.font = '11px "Courier New", monospace';
      context.fillStyle = '#8b949e';
      context.fillText(label, centerX, height / 2 + 12);
    });
  }
}
