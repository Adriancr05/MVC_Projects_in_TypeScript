/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 27 2026
 * @desc HangmanView — assembles the gallows, the word and the keyboard into the application layout.
 */

import { WordRenderer } from './WordRenderer.js';
import { GallowsRenderer } from './GallowsRenderer.js';
import { KeyboardRenderer } from './KeyboardRenderer.js';
import { HangmanState } from '../model/HangmanState.js';

/** Main view of the Hangman game. */
export class HangmanView {
  private readonly gallows: GallowsRenderer = new GallowsRenderer();
  private readonly word: WordRenderer = new WordRenderer();
  private readonly keyboard: KeyboardRenderer = new KeyboardRenderer();
  private readonly attempts: HTMLSpanElement;
  private readonly message: HTMLParagraphElement;
  private readonly newGameButton: HTMLButtonElement;

  /**
   * Builds the view inside the `#app` element.
   * @throws Error if the `#app` element is missing.
   */
  constructor() {
    const app = document.getElementById('app');
    if (!app) throw new Error('Missing #app element.');

    const layout = document.createElement('div');
    layout.className = 'hangman';

    const drawing = document.createElement('section');
    drawing.className = 'panel hangman__drawing';
    this.attempts = document.createElement('span');
    this.attempts.className = 'tag';
    drawing.append(this.gallows.element, this.attempts);

    const game = document.createElement('section');
    game.className = 'hangman__game';
    const heading = document.createElement('p');
    heading.className = 'heading';
    heading.textContent = 'Guess the country';
    this.message = document.createElement('p');
    this.message.className = 'status hangman__message';
    this.newGameButton = document.createElement('button');
    this.newGameButton.className = 'btn';
    this.newGameButton.textContent = 'New game';
    game.append(heading, this.word.element, this.message, this.keyboard.element, this.newGameButton);

    layout.append(drawing, game);
    app.appendChild(layout);
  }

  /**
   * Registers the callback fired when the player guesses a letter.
   * @param callback - Receives the guessed letter.
   */
  setOnGuess(callback: (letter: string) => void): void {
    this.keyboard.setOnGuess(callback);
  }

  /**
   * Registers the callback fired when the player clicks New game.
   * @param callback - No-argument callback.
   */
  setOnNewGame(callback: () => void): void {
    this.newGameButton.addEventListener('click', callback);
  }

  /**
   * Redraws every part of the view from the given state.
   * @param state - Immutable snapshot from the model.
   */
  update(state: HangmanState): void {
    this.gallows.render(state.wrongGuesses, state.status === 'lost');
    this.word.update(state);
    this.keyboard.update(state);
    this.attempts.textContent = `Wrong guesses: ${state.wrongGuesses} / ${state.maxWrong}`;
    this.attempts.className = state.wrongGuesses > 0 ? 'tag tag--error' : 'tag';

    this.message.classList.toggle('status--success', state.status === 'won');
    this.message.classList.toggle('status--error', state.status === 'lost');
    if (state.status === 'won') {
      this.message.textContent = 'You won! 🎉';
    } else if (state.status === 'lost') {
      this.message.textContent = `You lost. The word was ${state.secretWord}.`;
    } else {
      this.message.textContent = 'Click a letter or use your keyboard.';
    }
  }
}
