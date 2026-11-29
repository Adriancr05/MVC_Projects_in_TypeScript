/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc JokersRenderer — Jokers panel (empty in this version).
 */

import { createElement } from './Dom.js';

/** View sub-renderer for the Jokers panel. */
export class JokersRenderer {
  /** Root element of the panel. */
  readonly element: HTMLElement;

  /** Builds the empty Jokers panel. */
  constructor() {
    this.element = createElement('section', 'panel jokers');
    this.element.append(
      createElement('p', 'heading', 'Jokers'),
      createElement('div', 'jokers__icon', '🃏'),
      createElement('p', 'status', 'No jokers'),
    );
  }
}
