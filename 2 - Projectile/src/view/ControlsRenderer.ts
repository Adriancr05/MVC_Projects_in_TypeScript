/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc ControlsRenderer — launch parameter inputs and the Launch button.
 */

import { LaunchParams, ProjectileState } from '../model/ProjectileState.js';

/** View sub-renderer that owns the control panel. */
export class ControlsRenderer {
  /** Colours assigned to successive launches. */
  private static readonly LAUNCH_COLORS = [
    '#f85149', '#58a6ff', '#90fb86', '#f5c542',
    '#d2a8ff', '#39d0d8', '#ffa657', '#ff7eb6',
  ];

  /** Root element of the control panel. */
  readonly element: HTMLElement;

  private readonly heightInput: HTMLInputElement;
  private readonly speedInput: HTMLInputElement;
  private readonly angleInput: HTMLInputElement;
  private readonly drawCheckbox: HTMLInputElement;
  private readonly launchButton: HTMLButtonElement;
  private colorIndex = 0;
  private onLaunch: ((params: LaunchParams) => void) | null = null;

  /** Builds the control panel. */
  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'controls';

    this.heightInput = this.addNumberField('Initial height (m)', 0, 0, 500);
    this.speedInput = this.addNumberField('Initial speed (m/s)', 50, 0, 500);
    this.angleInput = this.addNumberField('Angle (deg)', 45, -90, 90);

    const checkLabel = document.createElement('label');
    checkLabel.className = 'label check';
    this.drawCheckbox = document.createElement('input');
    this.drawCheckbox.type = 'checkbox';
    this.drawCheckbox.checked = true;
    checkLabel.append(this.drawCheckbox, ' Draw trajectory');

    this.launchButton = document.createElement('button');
    this.launchButton.className = 'btn btn--primary';
    this.launchButton.textContent = '▶ Launch';
    this.launchButton.addEventListener('click', () => this.handleLaunchClick());

    this.element.append(checkLabel, this.launchButton);
  }

  /**
   * Registers the callback fired when the user launches a projectile.
   * @param callback - Receives the launch parameters.
   */
  setOnLaunch(callback: (params: LaunchParams) => void): void {
    this.onLaunch = callback;
  }

  /**
   * Disables the Launch button while a projectile is in the air.
   * @param state - Current simulation state.
   */
  update(state: ProjectileState): void {
    this.launchButton.disabled = state.inFlight;
    this.launchButton.textContent = state.inFlight ? '⏳ In flight…' : '▶ Launch';
  }

  /**
   * Appends a labelled numeric input to the panel.
   * @param text - Label text.
   * @param value - Initial value.
   * @param min - Minimum allowed value.
   * @param max - Maximum allowed value.
   * @returns The created input element.
   */
  private addNumberField(text: string, value: number, min: number, max: number): HTMLInputElement {
    const label = document.createElement('label');
    label.className = 'field';
    const caption = document.createElement('span');
    caption.className = 'label';
    caption.textContent = text;
    const input = document.createElement('input');
    input.className = 'input';
    input.type = 'number';
    input.value = String(value);
    input.min = String(min);
    input.max = String(max);
    input.step = '1';
    label.append(caption, input);
    this.element.appendChild(label);
    return input;
  }

  /** Reads and clamps the inputs, assigns the next colour and fires the launch callback. */
  private handleLaunchClick(): void {
    const height = parseFloat(this.heightInput.value);
    const speed = parseFloat(this.speedInput.value);
    const angle = parseFloat(this.angleInput.value);
    if ([height, speed, angle].some(Number.isNaN)) return;
    const colors = ControlsRenderer.LAUNCH_COLORS;
    const color = colors[this.colorIndex++ % colors.length];
    if (this.onLaunch) {
      this.onLaunch({
        initialHeight: Math.min(500, Math.max(0, height)),
        initialSpeed: Math.min(500, Math.max(0, speed)),
        angleDegrees: Math.min(90, Math.max(-90, angle)),
        drawTrajectory: this.drawCheckbox.checked,
        color,
      });
    }
  }
}
