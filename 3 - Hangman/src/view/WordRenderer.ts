/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 27 2026
 * @desc WordRenderer — shows one slot per letter of the secret word.
 */

import { HangmanState } from '../model/HangmanState.js';

/** View sub-renderer that displays the partially revealed word. */
export class WordRenderer {
  /** Root element of the word display. */
  readonly element: HTMLDivElement;

  /** Creates the word container. */
  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'word';
  }

  /**
   * Rebuilds the letter slots. Once the game is lost, missing letters are shown in red.
   * @param state - Current game state.
   */
  update(state: HangmanState): void {
    this.element.replaceChildren();
    state.revealed.forEach((char, index) => {
      const slot = document.createElement('span');
      if (char === ' ') {
        slot.className = 'word__gap';
      } else if (char === '_' && state.secretWord) {
        slot.className = 'word__slot word__slot--missed';
        slot.textContent = state.secretWord[index];
      } else {
        slot.className = 'word__slot';
        slot.textContent = char === '_' ? '' : char;
      }
      this.element.appendChild(slot);
    });
  }
}
