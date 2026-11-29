/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 22 2026
 * @desc LissajousView — assembles the canvas and the control panel into the application layout.
 */

import { CurveRenderer } from './CurveRenderer.js';
import { ControlsRenderer } from './ControlsRenderer.js';
import { CurveParamName, CurveParams, LissajousState } from '../model/LissajousState.js';

/** Main view of the Lissajous Curve application. */
export class LissajousView {
  private readonly curve: CurveRenderer = new CurveRenderer();
  private readonly controls: ControlsRenderer;
  private lastState: LissajousState | null = null;

  /**
   * Builds the view inside the `#app` element.
   * @param initial - Initial curve parameters shown in the controls.
   * @throws Error if the `#app` element is missing.
   */
  constructor(initial: Readonly<CurveParams>) {
    const app = document.getElementById('app');
    if (!app) throw new Error('Missing #app element.');
    this.controls = new ControlsRenderer(initial);

    const layout = document.createElement('div');
    layout.className = 'lissajous';
    const wrapper = document.createElement('div');
    wrapper.className = 'canvas-wrapper';
    wrapper.appendChild(this.curve.element);
    layout.append(wrapper, this.controls.element);
    app.appendChild(layout);

    new ResizeObserver(() => {
      this.curve.resize();
      if (this.lastState) this.curve.render(this.lastState.curve);
    }).observe(wrapper);
  }

  /**
   * Registers the callback fired when a parameter changes.
   * @param callback - Receives the parameter name and its new value.
   */
  setOnParamChange(callback: (name: CurveParamName, value: number) => void): void {
    this.controls.setOnParamChange(callback);
  }

  /**
   * Registers the callback fired when the Animate checkbox changes.
   * @param callback - Receives whether the curve must be animated.
   */
  setOnAnimateChange(callback: (animating: boolean) => void): void {
    this.controls.setOnAnimateChange(callback);
  }

  /**
   * Redraws the view from the given state.
   * @param state - Immutable snapshot from the model.
   */
  update(state: LissajousState): void {
    this.lastState = state;
    this.controls.update(state);
    this.curve.render(state.curve);
  }
}
