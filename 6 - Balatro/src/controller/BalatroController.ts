/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc BalatroController - Wires the BalatroModel and BalatroView.
 */

import { BalatroView }  from '../view/BalatroView.js';
import { BalatroModel } from '../model/BalatroModel.js';

/** Controller for the Balatro game. */
export class BalatroController {
  private readonly model: BalatroModel = new BalatroModel();
  private readonly view:  BalatroView  = new BalatroView();

  /** Creates the controller, wires all view callbacks and renders the initial state. */
  constructor() {
    this.view.setOnPlayHand(() => this.handlePlayHand());
    this.view.setOnDiscard(() => this.handleDiscard());
    this.view.setOnNewGame(() => this.handleNewGame());
    this.view.setOnSortHand(() => this.handleSortHand());
    this.view.setOnCardClick((index) => this.handleCardClick(index));
    this.render();
  }

  /** Reads the current model state and passes it to the view for rendering. */
  private render(): void {
    this.view.update(this.model.getState());
  }

  /** Handles the Play Hand button. */
  private handlePlayHand(): void {
    this.model.playHand();
    this.render();
  }

  /** Handles the Discard button. */
  private handleDiscard(): void {
    this.model.discard();
    this.render();
  }

  /** Handles the New Game button. */
  private handleNewGame(): void {
    this.model.newGame();
    this.render();
  }

  /** Handles the Sort Hand button. */
  private handleSortHand(): void {
    this.model.sortHand();
    this.render();
  }

  /**
   * Handles a card click.
   * @param index - 0-based index of the clicked card in the hand.
   */
  private handleCardClick(index: number): void {
    this.model.toggleCardSelection(index);
    this.render();
  }
}
