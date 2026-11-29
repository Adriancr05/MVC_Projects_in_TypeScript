/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc ControlsRenderer — action buttons, counters and the result message.
 */

import { createElement } from './Dom.js';
import { BalatroState } from '../model/BalatroState.js';

/** View sub-renderer for the game controls. */
export class ControlsRenderer {
  /** Root element of the panel. */
  readonly element: HTMLElement;

  private readonly playButton: HTMLButtonElement;
  private readonly discardButton: HTMLButtonElement;
  private readonly sortButton: HTMLButtonElement;
  private readonly handsCount: HTMLSpanElement;
  private readonly discardsCount: HTMLSpanElement;
  private readonly lastHand: HTMLSpanElement;
  private readonly message: HTMLParagraphElement;

  private onPlayHand: (() => void) | null = null;
  private onDiscard: (() => void) | null = null;
  private onNewGame: (() => void) | null = null;
  private onSortHand: (() => void) | null = null;

  /** Builds the counters, the buttons and the message area. */
  constructor() {
    this.element = createElement('section', 'panel');

    const counters = createElement('div', 'row');
    this.handsCount = createElement('span', 'tag tag--info');
    this.lastHand = createElement('span', 'tag', 'Last: —');
    this.discardsCount = createElement('span', 'tag tag--warning');
    counters.append(this.handsCount, this.lastHand, this.discardsCount);

    const buttons = createElement('div', 'buttons');
    this.playButton = createElement('button', 'btn btn--primary', 'Play Hand');
    this.discardButton = createElement('button', 'btn', 'Discard');
    this.sortButton = createElement('button', 'btn', 'Sort Hand');
    const handInfoButton = createElement('button', 'btn', 'Hand Info');
    handInfoButton.disabled = true;
    handInfoButton.title = 'Not available in this version';
    const newGameButton = createElement('button', 'btn', 'New Game');
    buttons.append(this.playButton, this.discardButton, this.sortButton, handInfoButton, newGameButton);

    this.playButton.addEventListener('click', () => { if (this.onPlayHand) this.onPlayHand(); });
    this.discardButton.addEventListener('click', () => { if (this.onDiscard) this.onDiscard(); });
    this.sortButton.addEventListener('click', () => { if (this.onSortHand) this.onSortHand(); });
    newGameButton.addEventListener('click', () => { if (this.onNewGame) this.onNewGame(); });

    this.message = createElement('p', 'status controls__message');
    this.element.append(counters, buttons, this.message);
  }

  /**
   * Registers the Play Hand callback.
   * @param callback - No-argument callback.
   */
  setOnPlayHand(callback: () => void): void { this.onPlayHand = callback; }

  /**
   * Registers the Discard callback.
   * @param callback - No-argument callback.
   */
  setOnDiscard(callback: () => void): void { this.onDiscard = callback; }

  /**
   * Registers the New Game callback.
   * @param callback - No-argument callback.
   */
  setOnNewGame(callback: () => void): void { this.onNewGame = callback; }

  /**
   * Registers the Sort Hand callback.
   * @param callback - No-argument callback.
   */
  setOnSortHand(callback: () => void): void { this.onSortHand = callback; }

  /**
   * Updates the counters, enables or disables the buttons and shows the result message.
   * @param state - Current game state.
   */
  update(state: BalatroState): void {
    this.handsCount.textContent = `Hands: ${state.handsLeft}`;
    this.discardsCount.textContent = `Discards: ${state.discardsLeft}`;
    this.lastHand.textContent = state.lastHandResult
      ? `Last: ${state.lastHandResult.type} (+${state.lastPlayScore})`
      : 'Last: —';

    const hasSelection = state.selectedIndices.size > 0;
    this.playButton.disabled = state.gameOver || !hasSelection || state.handsLeft <= 0;
    this.discardButton.disabled = state.gameOver || !hasSelection || state.discardsLeft <= 0;
    this.sortButton.disabled = state.gameOver;

    this.message.classList.toggle('status--success', state.gameOver && state.won);
    this.message.classList.toggle('status--error', state.gameOver && !state.won);
    if (!state.gameOver) {
      this.message.textContent = '';
    } else {
      this.message.textContent = state.won ? 'You cleared the Small Blind!' : 'No hands left — game over!';
    }
  }
}
