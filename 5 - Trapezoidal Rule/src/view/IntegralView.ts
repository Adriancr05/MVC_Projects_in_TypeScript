/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 12 2026
 * @desc IntegralView — assembles the form, the canvas and the result into the application layout.
 */

import { CanvasRenderer } from './CanvasRenderer.js';
import { ResultRenderer } from './ResultRenderer.js';
import { ControlsRenderer } from './ControlsRenderer.js';
import { IntegralInput, IntegralState } from '../model/IntegralState.js';

/** Main view of the Trapezoidal Rule application. */
export class IntegralView {
  private readonly controls: ControlsRenderer = new ControlsRenderer();
  private readonly canvas: CanvasRenderer = new CanvasRenderer();
  private readonly result: ResultRenderer = new ResultRenderer();

  /**
   * Builds the view inside the `#app` element.
   * @throws Error if the `#app` element is missing.
   */
  constructor() {
    const app = document.getElementById('app');
    if (!app) throw new Error('Missing #app element.');
    const layout = document.createElement('div');
    layout.className = 'integral';
    const plot = document.createElement('div');
    plot.className = 'integral__plot';
    const canvasPanel = document.createElement('section');
    canvasPanel.className = 'panel integral__canvas';
    canvasPanel.appendChild(this.canvas.element);
    plot.append(canvasPanel, this.result.element);
    layout.append(this.controls.element, plot);
    app.appendChild(layout);
  }

  /**
   * Registers the callback fired when the user asks to recompute.
   * @param callback - No-argument callback.
   */
  setOnUpdate(callback: () => void): void {
    this.controls.setOnUpdate(callback);
  }

  /**
   * Reads the current form values.
   * @returns The four integral parameters.
   */
  getValues(): IntegralInput {
    return this.controls.getValues();
  }

  /**
   * Distributes the latest model state to every sub-renderer.
   * @param state - Immutable snapshot from the model.
   */
  update(state: IntegralState): void {
    this.controls.update(state);
    this.canvas.draw(state);
    this.result.update(state);
  }
}
