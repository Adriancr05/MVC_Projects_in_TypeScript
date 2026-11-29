/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 22 2026
 * @desc ControlsRenderer — slider and number input for every parameter, plus the Animate switch.
 */

import { CurveParamName, CurveParams, LissajousState } from '../model/LissajousState.js';

/** Description of one parameter control. */
export interface ParamControlSpec {
  name: CurveParamName;
  label: string;
  min: number;
  max: number;
  step: number;
}

/** A synchronised slider + number input pair. */
export interface ParamControl {
  slider: HTMLInputElement;
  input: HTMLInputElement;
}

/** View sub-renderer that owns the control panel. */
export class ControlsRenderer {
  private static readonly SPECS: readonly ParamControlSpec[] = [
    { name: 'amplitudeX', label: 'A (px)', min: 1, max: 400, step: 1 },
    { name: 'amplitudeY', label: 'B (px)', min: 1, max: 400, step: 1 },
    { name: 'frequencyX', label: 'a', min: 1, max: 40, step: 1 },
    { name: 'frequencyY', label: 'b', min: 1, max: 40, step: 1 },
    { name: 'phaseShift', label: 'φ (π rad)', min: 0, max: 2, step: 0.01 },
  ];

  /** Root element of the control panel. */
  readonly element: HTMLElement;
  private readonly controls: Map<CurveParamName, ParamControl> = new Map();
  private readonly animateCheckbox: HTMLInputElement;
  private onParamChange: ((name: CurveParamName, value: number) => void) | null = null;
  private onAnimateChange: ((animating: boolean) => void) | null = null;

  /**
   * Builds the control panel with the initial parameter values.
   * @param initial - Initial curve parameters.
   */
  constructor(initial: Readonly<CurveParams>) {
    this.element = document.createElement('aside');
    this.element.className = 'panel controls';

    const heading = document.createElement('p');
    heading.className = 'heading';
    heading.textContent = 'Parameters';
    const formula = document.createElement('p');
    formula.className = 'formula';
    formula.innerHTML = 'x(t) = A·sin(a·t + φ)<br>y(t) = B·sin(b·t)';
    this.element.append(heading, formula);

    for (const spec of ControlsRenderer.SPECS) this.addControl(spec, initial[spec.name]);

    const animateLabel = document.createElement('label');
    animateLabel.className = 'label check';
    this.animateCheckbox = document.createElement('input');
    this.animateCheckbox.type = 'checkbox';
    this.animateCheckbox.checked = true;
    this.animateCheckbox.addEventListener('change', () => {
      if (this.onAnimateChange) this.onAnimateChange(this.animateCheckbox.checked);
    });
    animateLabel.append(this.animateCheckbox, ' Animate');
    this.element.appendChild(animateLabel);
  }

  /**
   * Registers the callback fired when a parameter changes.
   * @param callback - Receives the parameter name and its new value.
   */
  setOnParamChange(callback: (name: CurveParamName, value: number) => void): void {
    this.onParamChange = callback;
  }

  /**
   * Registers the callback fired when the Animate checkbox changes.
   * @param callback - Receives whether the curve must be animated.
   */
  setOnAnimateChange(callback: (animating: boolean) => void): void {
    this.onAnimateChange = callback;
  }

  /**
   * While animating, shows the current animated phase in the φ controls.
   * @param state - Current state of the curve.
   */
  update(state: LissajousState): void {
    this.animateCheckbox.checked = state.animating;
    const phase = this.controls.get('phaseShift');
    if (phase && state.animating) {
      const value = state.animatedPhase.toFixed(2);
      phase.slider.value = value;
      if (document.activeElement !== phase.input) phase.input.value = value;
    }
  }

  /**
   * Appends a labelled slider + number input pair kept in sync with each other.
   * @param spec - Description of the parameter.
   * @param value - Initial value.
   */
  private addControl(spec: ParamControlSpec, value: number): void {
    const field = document.createElement('div');
    field.className = 'field';
    const label = document.createElement('label');
    label.className = 'label';
    label.textContent = spec.label;
    label.htmlFor = `${spec.name}Input`;

    const row = document.createElement('div');
    row.className = 'control-row';
    const slider = this.createInput('range', spec, value);
    const input = this.createInput('number', spec, value);
    input.id = `${spec.name}Input`;
    input.className = 'input';
    row.append(slider, input);
    field.append(label, row);
    this.element.appendChild(field);
    this.controls.set(spec.name, { slider, input });

    slider.addEventListener('input', () => {
      input.value = slider.value;
      this.emit(spec, parseFloat(slider.value));
    });
    input.addEventListener('input', () => {
      const parsed = parseFloat(input.value);
      if (Number.isNaN(parsed)) return;
      slider.value = input.value;
      this.emit(spec, parsed);
    });
  }

  /**
   * Creates an input element configured for a parameter.
   * @param type - `"range"` or `"number"`.
   * @param spec - Description of the parameter.
   * @param value - Initial value.
   * @returns The configured input.
   */
  private createInput(type: string, spec: ParamControlSpec, value: number): HTMLInputElement {
    const input = document.createElement('input');
    input.type = type;
    input.min = String(spec.min);
    input.max = String(spec.max);
    input.step = String(spec.step);
    input.value = String(value);
    return input;
  }

  /**
   * Clamps a value to the parameter range and forwards it to the registered callback.
   * @param spec - Description of the parameter.
   * @param value - New value.
   */
  private emit(spec: ParamControlSpec, value: number): void {
    const clamped = Math.min(spec.max, Math.max(spec.min, value));
    if (this.onParamChange) this.onParamChange(spec.name, clamped);
  }
}
