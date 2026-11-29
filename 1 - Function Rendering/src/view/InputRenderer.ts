/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc InputRenderer — input bar where the user types the expression to plot.
 */

import { FunctionState } from '../model/FunctionState.js';

/** View sub-renderer that owns the expression input bar. */
export class InputRenderer {
  /** Root element of the input bar. */
  readonly element: HTMLElement;

  private readonly input: HTMLInputElement;
  private readonly status: HTMLSpanElement;
  private onSubmit: ((expression: string) => void) | null = null;

  /** Builds the input bar: label, text field, Draw button and status message. */
  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'input-bar';

    const label = document.createElement('label');
    label.className = 'label';
    label.htmlFor = 'fnInput';
    label.textContent = 'f(x) =';

    this.input = document.createElement('input');
    this.input.id = 'fnInput';
    this.input.className = 'input';
    this.input.type = 'text';
    this.input.placeholder = 'e.g. sin(x), exp(x), sqrt(x), x^2 - 3';
    this.input.autocomplete = 'off';
    this.input.spellcheck = false;

    const button = document.createElement('button');
    button.className = 'btn btn--primary';
    button.textContent = 'Draw';

    this.status = document.createElement('span');
    this.status.className = 'status';

    button.addEventListener('click', () => this.submit());
    this.input.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') this.submit();
    });

    this.element.append(label, this.input, button, this.status);
  }

  /**
   * Registers the callback fired when the user submits an expression.
   * @param callback - Receives the typed expression.
   */
  setOnSubmit(callback: (expression: string) => void): void {
    this.onSubmit = callback;
  }

  /**
   * Shows the error of the last submission, if any.
   * @param state - Current state of the model.
   */
  update(state: FunctionState): void {
    this.status.textContent = state.error ? `Error: ${state.error}` : '';
    this.status.classList.toggle('status--error', state.error !== null);
  }

  /** Forwards the typed expression to the registered callback. */
  private submit(): void {
    if (this.onSubmit) this.onSubmit(this.input.value);
  }
}
