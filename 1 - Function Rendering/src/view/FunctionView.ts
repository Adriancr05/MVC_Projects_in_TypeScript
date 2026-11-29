/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc FunctionView — assembles the canvas and the input bar into the application layout.
 */

import { AxisRenderer } from './AxisRenderer.js';
import { CurveRenderer } from './CurveRenderer.js';
import { InputRenderer } from './InputRenderer.js';
import { FunctionState } from '../model/FunctionState.js';

/** Main view of the Function Rendering application. */
export class FunctionView {
  private static readonly BACKGROUND = '#111111';

  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private readonly axes: AxisRenderer = new AxisRenderer();
  private readonly curve: CurveRenderer = new CurveRenderer();
  private readonly input: InputRenderer = new InputRenderer();
  private lastState: FunctionState | null = null;

  /**
   * Builds the view inside the `#app` element and keeps the canvas
   * resolution in sync with its displayed size.
   * @throws Error if the `#app` element is missing or the canvas has no 2D context.
   */
  constructor() {
    const app = document.getElementById('app');
    if (!app) throw new Error('Missing #app element.');

    const wrapper = document.createElement('div');
    wrapper.className = 'canvas-wrapper';
    this.canvas = document.createElement('canvas');
    wrapper.appendChild(this.canvas);
    app.append(wrapper, this.input.element);

    const context = this.canvas.getContext('2d');
    if (!context) throw new Error('Unable to obtain a 2D rendering context.');
    this.context = context;

    new ResizeObserver(() => this.resize()).observe(wrapper);
  }

  /**
   * Registers the callback fired when the user submits a new expression.
   * @param callback - Receives the typed expression.
   */
  setOnSubmit(callback: (expression: string) => void): void {
    this.input.setOnSubmit(callback);
  }

  /**
   * Redraws the whole view from the given state.
   * @param state - Immutable snapshot from the model.
   */
  update(state: FunctionState): void {
    this.lastState = state;
    this.input.update(state);
    this.draw();
  }

  /** Matches the canvas buffer to its CSS size (accounting for the device pixel ratio) and redraws. */
  private resize(): void {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = Math.round(rect.width * dpr);
    this.canvas.height = Math.round(rect.height * dpr);
    this.context.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.draw();
  }

  /** Clears the canvas and draws the axes and the curve of the last state. */
  private draw(): void {
    if (!this.lastState) return;
    const { width, height } = this.canvas.getBoundingClientRect();
    this.context.fillStyle = FunctionView.BACKGROUND;
    this.context.fillRect(0, 0, width, height);
    const { viewport, samples, label } = this.lastState;
    this.axes.render(this.context, viewport, width, height);
    this.curve.render(this.context, viewport, samples, label, width, height);
  }
}
