/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 27 2026
 * @desc KeyboardRenderer — on-screen keyboard with one button per letter.
 */

import { HangmanState } from '../model/HangmanState.js';

/** View sub-renderer that owns the letter buttons (and listens to the physical keyboard). */
export class KeyboardRenderer {
  private static readonly LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  /** Root element of the keyboard. */
  readonly element: HTMLDivElement;
  private readonly buttons: Map<string, HTMLButtonElement> = new Map();
  private onGuess: ((letter: string) => void) | null = null;

  /** Builds one button per letter and listens to key presses. */
  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'keyboard';
    for (const letter of KeyboardRenderer.LETTERS) {
      const button = document.createElement('button');
      button.className = 'key';
      button.textContent = letter;
      button.addEventListener('click', () => this.guess(letter));
      this.buttons.set(letter, button);
      this.element.appendChild(button);
    }
    document.addEventListener('keydown', (event: KeyboardEvent) => {
      const letter = event.key.toUpperCase();
      if (!event.ctrlKey && !event.metaKey && !event.altKey && this.buttons.has(letter)) this.guess(letter);
    });
  }

  /**
   * Registers the callback fired when the player guesses a letter.
   * @param callback - Receives the guessed letter (A–Z).
   */
  setOnGuess(callback: (letter: string) => void): void {
    this.onGuess = callback;
  }

  /**
   * Marks guessed letters as correct or wrong and disables every key once the game is over.
   * @param state - Current game state.
   */
  update(state: HangmanState): void {
    const over = state.status !== 'playing';
    for (const [letter, button] of this.buttons) {
      const correct = state.correctLetters.has(letter);
      const wrong = state.wrongLetters.has(letter);
      button.classList.toggle('key--correct', correct);
      button.classList.toggle('key--wrong', wrong);
      button.disabled = over || correct || wrong;
    }
  }

  /**
   * Forwards a guess to the registered callback unless the key is disabled.
   * @param letter - Guessed letter.
   */
  private guess(letter: string): void {
    if (this.onGuess && !this.buttons.get(letter)?.disabled) this.onGuess(letter);
  }
}
