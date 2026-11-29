/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 12 2026
 * @desc ControlsRenderer — form with the expression, the bounds and the number of steps.
 */

import { IntegralInput, IntegralState } from '../model/IntegralState.js';

/** View sub-renderer that owns the input form. */
export class ControlsRenderer {
  /** Root element of the form panel. */
  readonly element: HTMLElement;

  private readonly expressionInput: HTMLInputElement;
  private readonly fromInput: HTMLInputElement;
  private readonly toInput: HTMLInputElement;
  private readonly stepsInput: HTMLInputElement;
  private readonly errorMessage: HTMLParagraphElement;
  private onUpdate: (() => void) | null = null;

  /** Builds the form with its default values. */
  constructor() {
    this.element = document.createElement('section');
    this.element.className = 'panel controls';

    const heading = document.createElement('p');
    heading.className = 'heading';
    heading.textContent = 'Integral parameters';
    this.element.appendChild(heading);

    this.expressionInput = this.addField('Expression f(x)', 'text', 'sin(x)');
    this.expressionInput.placeholder = 'e.g. sin(x), x^2, exp(x)';
    this.expressionInput.autocomplete = 'off';
    this.expressionInput.spellcheck = false;
    this.fromInput = this.addField('From (a)', 'number', '0');
    this.fromInput.step = '0.1';
    this.toInput = this.addField('To (b)', 'number', '3.14159');
    this.toInput.step = '0.1';
    this.stepsInput = this.addField('Steps (n)', 'number', '5');
    this.stepsInput.min = '1';
    this.stepsInput.max = '10000';

    const button = document.createElement('button');
    button.className = 'btn btn--primary';
    button.textContent = 'Update';
    button.addEventListener('click', () => this.fireUpdate());

    this.errorMessage = document.createElement('p');
    this.errorMessage.className = 'status status--error';

    this.element.append(button, this.errorMessage);
  }

  /**
   * Registers the callback fired when the user clicks Update or presses Enter in a field.
   * @param callback - No-argument callback.
   */
  setOnUpdate(callback: () => void): void {
    this.onUpdate = callback;
  }

  /**
   * Reads the current values of the form.
   * @returns The expression and the numeric bounds and steps.
   */
  getValues(): IntegralInput {
    return {
      expression: this.expressionInput.value.trim(),
      from: parseFloat(this.fromInput.value),
      to: parseFloat(this.toInput.value),
      steps: parseInt(this.stepsInput.value, 10),
    };
  }

  /**
   * Shows the error of the last computation, if any.
   * @param state - Latest state from the model.
   */
  update(state: IntegralState): void {
    this.errorMessage.textContent = state.error ? `Error: ${state.error}` : '';
  }

  /**
   * Appends a labelled input to the form.
   * @param text - Label text.
   * @param type - Input type.
   * @param value - Initial value.
   * @returns The created input element.
   */
  private addField(text: string, type: string, value: string): HTMLInputElement {
    const field = document.createElement('label');
    field.className = 'field';
    const caption = document.createElement('span');
    caption.className = 'label';
    caption.textContent = text;
    const input = document.createElement('input');
    input.className = 'input';
    input.type = type;
    input.value = value;
    input.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') this.fireUpdate();
    });
    field.append(caption, input);
    this.element.appendChild(field);
    return input;
  }

  /** Calls the registered update callback. */
  private fireUpdate(): void {
    if (this.onUpdate) this.onUpdate();
  }
}
