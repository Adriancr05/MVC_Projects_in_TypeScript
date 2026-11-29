/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc BalatroView — assembles every sub-renderer into the game layout.
 */

import { createElement } from './Dom.js';
import { HandRenderer } from './HandRenderer.js';
import { ScoreRenderer } from './ScoreRenderer.js';
import { HeaderRenderer } from './HeaderRenderer.js';
import { JokersRenderer } from './JokersRenderer.js';
import { ControlsRenderer } from './ControlsRenderer.js';
import { BalatroState } from '../model/BalatroState.js';
import { ScorePreviewRenderer } from './ScorePreviewRenderer.js';

/** Main view of the Balatro game. */
export class BalatroView {
  private readonly header: HeaderRenderer = new HeaderRenderer();
  private readonly jokers: JokersRenderer = new JokersRenderer();
  private readonly score: ScoreRenderer = new ScoreRenderer();
  private readonly hand: HandRenderer = new HandRenderer();
  private readonly preview: ScorePreviewRenderer = new ScorePreviewRenderer();
  private readonly controls: ControlsRenderer = new ControlsRenderer();

  /**
   * Builds the game layout inside the `#app` element.
   * @throws Error if the `#app` element is missing.
   */
  constructor() {
    const app = document.getElementById('app');
    if (!app) throw new Error('Missing #app element.');
    const layout = createElement('div', 'balatro');
    const columns = createElement('div', 'balatro__columns');
    const side = createElement('div', 'balatro__side');
    side.appendChild(this.jokers.element);
    const board = createElement('div', 'balatro__board');
    board.append(this.score.element, this.hand.element, this.preview.element, this.controls.element);
    columns.append(side, board);
    layout.append(this.header.element, columns);
    app.appendChild(layout);
  }

  /**
   * Registers the Play Hand callback.
   * @param callback - No-argument callback.
   */
  setOnPlayHand(callback: () => void): void { this.controls.setOnPlayHand(callback); }

  /**
   * Registers the Discard callback.
   * @param callback - No-argument callback.
   */
  setOnDiscard(callback: () => void): void { this.controls.setOnDiscard(callback); }

  /**
   * Registers the New Game callback.
   * @param callback - No-argument callback.
   */
  setOnNewGame(callback: () => void): void { this.controls.setOnNewGame(callback); }

  /**
   * Registers the Sort Hand callback.
   * @param callback - No-argument callback.
   */
  setOnSortHand(callback: () => void): void { this.controls.setOnSortHand(callback); }

  /**
   * Registers the callback fired when a card is clicked.
   * @param callback - Receives the 0-based index of the clicked card.
   */
  setOnCardClick(callback: (index: number) => void): void { this.hand.setOnCardClick(callback); }

  /**
   * Distributes the latest game state to every sub-renderer.
   * @param state - Immutable snapshot from the model.
   */
  update(state: BalatroState): void {
    this.header.update(state);
    this.score.update(state);
    this.hand.update(state);
    this.preview.update(state);
    this.controls.update(state);
  }
}
