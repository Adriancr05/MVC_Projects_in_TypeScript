/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc ProjectileView — assembles the canvases and the control panel into the application layout.
 */

import { AxesRenderer } from './AxesRenderer.js';
import { CannonRenderer } from './CannonRenderer.js';
import { SummaryRenderer } from './SummaryRenderer.js';
import { ControlsRenderer } from './ControlsRenderer.js';
import { CoordinateMapper } from './CoordinateMapper.js';
import { TrajectoryRenderer } from './TrajectoryRenderer.js';
import { LaunchParams, ProjectileState } from '../model/ProjectileState.js';

/** Main view of the Projectile application. */
export class ProjectileView {
  /** Scale (pixels per metre) used to draw the empty axes before the first launch. */
  private static readonly PREVIEW_SCALE = 4;

  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private readonly axes: AxesRenderer = new AxesRenderer();
  private readonly cannon: CannonRenderer = new CannonRenderer();
  private readonly trajectory: TrajectoryRenderer = new TrajectoryRenderer();
  private readonly summary: SummaryRenderer = new SummaryRenderer();
  private readonly controls: ControlsRenderer = new ControlsRenderer();
  private lastState: ProjectileState | null = null;

  /**
   * Builds the view inside the `#app` element.
   * @throws Error if the `#app` element is missing or the canvas has no 2D context.
   */
  constructor() {
    const app = document.getElementById('app');
    if (!app) throw new Error('Missing #app element.');

    const wrapper = document.createElement('div');
    wrapper.className = 'canvas-wrapper';
    this.canvas = document.createElement('canvas');
    wrapper.appendChild(this.canvas);
    app.append(wrapper, this.summary.element, this.controls.element);

    const context = this.canvas.getContext('2d');
    if (!context) throw new Error('Unable to obtain a 2D rendering context.');
    this.context = context;

    new ResizeObserver(() => this.resize()).observe(wrapper);
  }

  /**
   * Registers the callback fired when the user launches a projectile.
   * @param callback - Receives the launch parameters.
   */
  setOnLaunch(callback: (params: LaunchParams) => void): void {
    this.controls.setOnLaunch(callback);
  }

  /**
   * Computes a scale so that a trajectory fits comfortably in the main canvas.
   * @param rangeM - Horizontal range in metres.
   * @param maxHeightM - Maximum height in metres.
   * @returns Pixels per metre.
   */
  computeAutoScale(rangeM: number, maxHeightM: number): number {
    const { width, height } = this.canvas.getBoundingClientRect();
    const usableWidth = width - CoordinateMapper.MARGIN_LEFT - CoordinateMapper.MARGIN_RIGHT;
    const usableHeight = height - CoordinateMapper.MARGIN_BOTTOM - CoordinateMapper.MARGIN_TOP;
    return Math.min(usableWidth / Math.max(rangeM, 1), usableHeight / Math.max(maxHeightM, 1));
  }

  /**
   * Redraws the whole view from the given state.
   * @param state - Immutable snapshot from the model.
   */
  update(state: ProjectileState): void {
    this.lastState = state;
    this.controls.update(state);
    this.summary.update(state);
    this.draw();
  }

  /** Matches both canvas buffers to their CSS size and redraws. */
  private resize(): void {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = Math.round(rect.width * dpr);
    this.canvas.height = Math.round(rect.height * dpr);
    this.context.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.summary.resize();
    if (this.lastState) this.update(this.lastState);
  }

  /** Draws the axes, every stored trajectory and the current projectile. */
  private draw(): void {
    const { width, height } = this.canvas.getBoundingClientRect();
    const context = this.context;
    context.fillStyle = '#111111';
    context.fillRect(0, 0, width, height);
    const state = this.lastState;
    if (!state) return;

    const scale = state.scale > 0 ? state.scale : ProjectileView.PREVIEW_SCALE;
    this.axes.render(context, width, height, scale);
    for (const launch of state.launches) {
      if (launch.drawTrajectory) this.trajectory.drawPath(context, launch.path, launch.color, scale, height);
    }
    if (state.flight) {
      const { params, path, position } = state.flight;
      if (params.drawTrajectory) this.trajectory.drawPath(context, path, params.color, scale, height);
      this.cannon.render(context, params.initialHeight, params.angleDegrees, scale, height, params.color);
      this.trajectory.drawBall(context, position, params.color, scale, height);
    }
  }
}
