/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 12 2026
 * @desc ResultRenderer — shows the sum of all trapezoid areas.
 */

import { IntegralState } from '../model/IntegralState.js';

/** View sub-renderer that displays the approximated integral. */
export class ResultRenderer {
  /** Root element of the result panel. */
  readonly element: HTMLElement;
  private readonly value: HTMLElement;

  /** Builds the result panel. */
  constructor() {
    this.element = document.createElement('section');
    this.element.className = 'panel result';
    this.value = document.createElement('strong');
    this.value.className = 'result__value';
    this.value.textContent = '—';
    this.element.append('Sum of all trapezium areas: ', this.value);
  }

  /**
   * Displays the result, or a dash if it could not be computed.
   * @param state - Latest state from the model.
   */
  update(state: IntegralState): void {
    this.value.textContent = state.result !== null && state.error === null ? state.result.toFixed(7) : '—';
  }
}
