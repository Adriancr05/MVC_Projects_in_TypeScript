/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 27 2026
 * @desc HangmanController — wires the HangmanModel and the HangmanView.
 */

import { HangmanView } from '../view/HangmanView.js';
import { HangmanModel } from '../model/HangmanModel.js';

/** Controller of the Hangman game. */
export class HangmanController {
  private readonly model: HangmanModel = new HangmanModel();
  private readonly view: HangmanView = new HangmanView();

  /** Wires the view callbacks and renders the first game. */
  constructor() {
    this.view.setOnGuess((letter) => this.handleGuess(letter));
    this.view.setOnNewGame(() => this.handleNewGame());
    this.render();
  }

  /** Passes the current model state to the view. */
  private render(): void {
    this.view.update(this.model.getState());
  }

  /**
   * Handles a letter guess.
   * @param letter - Guessed letter.
   */
  private handleGuess(letter: string): void {
    this.model.guess(letter);
    this.render();
  }

  /** Starts a new game with a new word. */
  private handleNewGame(): void {
    this.model.newGame();
    this.render();
  }
}
