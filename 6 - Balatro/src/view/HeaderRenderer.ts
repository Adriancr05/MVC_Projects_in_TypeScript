/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc HeaderRenderer — statistics bar with level, money, round and remaining deck.
 */

import { createElement } from './Dom.js';
import { BalatroState } from '../model/BalatroState.js';

/** View sub-renderer for the top statistics bar. */
export class HeaderRenderer {
  /** Root element of the statistics bar. */
  readonly element: HTMLElement;
  private readonly deckLabel: HTMLSpanElement;

  /** Builds the statistics bar. Level, money and round are fixed in this single-level version. */
  constructor() {
    this.element = createElement('nav', 'panel stats');
    const fixed = [
      { label: 'Level', value: 'Small Blind', modifier: 'tag--warning' },
      { label: 'Money', value: '$4', modifier: 'tag--accent' },
      { label: 'Round', value: '1', modifier: 'tag--info' },
    ];
    for (const { label, value, modifier } of fixed) {
      this.element.appendChild(this.createStat(label, createElement('span', `tag ${modifier}`, value)));
    }
    this.deckLabel = createElement('span', 'tag');
    const deck = this.createStat('Deck', this.deckLabel);
    deck.classList.add('stats__deck');
    this.element.appendChild(deck);
  }

  /**
   * Refreshes the number of cards left in the deck.
   * @param state - Current game state.
   */
  update(state: BalatroState): void {
    this.deckLabel.textContent = `${state.deckRemaining} / 52`;
  }

  /**
   * Builds one labelled statistic.
   * @param label - Caption shown above the value.
   * @param value - Element that shows the value.
   * @returns The statistic element.
   */
  private createStat(label: string, value: HTMLElement): HTMLDivElement {
    const stat = createElement('div', 'stats__item');
    stat.append(createElement('p', 'heading', label), value);
    return stat;
  }
}
