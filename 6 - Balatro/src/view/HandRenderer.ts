/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc HandRenderer — shows the cards in the player's hand.
 */

import { createElement } from './Dom.js';
import { Card, Rank, Suit } from '../model/Card.js';
import { BalatroState } from '../model/BalatroState.js';

/** View sub-renderer for the player's hand. */
export class HandRenderer {
  /** File name used for each face rank in the card images (numbers keep their value). */
  private static readonly RANK_FILE_NAMES: Partial<Record<Rank, string>> = {
    A: 'ace',
    J: 'jack',
    Q: 'queen',
    K: 'king',
  };

  /** Root element of the panel. */
  readonly element: HTMLElement;
  private readonly cardsContainer: HTMLDivElement;
  private onCardClick: ((index: number) => void) | null = null;

  /** Builds the hand panel. */
  constructor() {
    this.element = createElement('section', 'panel');
    this.cardsContainer = createElement('div', 'hand');
    this.element.append(createElement('p', 'heading', 'Your hand · click cards to select (max 5)'), this.cardsContainer);
  }

  /**
   * Registers the callback fired when a card is clicked.
   * @param callback - Receives the 0-based index of the clicked card.
   */
  setOnCardClick(callback: (index: number) => void): void {
    this.onCardClick = callback;
  }

  /**
   * Re-renders every card of the hand.
   * @param state - Current game state.
   */
  update(state: BalatroState): void {
    this.cardsContainer.replaceChildren();
    state.hand.forEach((card, index) => {
      const cardElement = this.buildCardElement(card, state.selectedIndices.has(index));
      if (!state.gameOver) {
        cardElement.classList.add('card--clickable');
        cardElement.addEventListener('click', () => {
          if (this.onCardClick) this.onCardClick(index);
        });
      }
      this.cardsContainer.appendChild(cardElement);
    });
  }

  /**
   * Builds the URL of the image of a card, e.g. `ace_of_spades.png`.
   * The images live in `public/`, which Vite serves from the app's base URL.
   * @param rank - Rank of the card.
   * @param suit - Suit of the card.
   * @returns URL of the PNG file.
   */
  private static cardImageUrl(rank: Rank, suit: Suit): string {
    const rankName = HandRenderer.RANK_FILE_NAMES[rank] ?? rank;
    return `${import.meta.env.BASE_URL}assets/img/PNG-cards-1.3/${rankName}_of_${suit}.png`;
  }

  /**
   * Builds the element of one card.
   * @param card - Card to display.
   * @param isSelected - Whether the card is selected.
   * @returns The card element.
   */
  private buildCardElement(card: Card, isSelected: boolean): HTMLDivElement {
    const cardElement = createElement('div', isSelected ? 'card card--selected' : 'card');
    const image = createElement('img', '');
    image.src = HandRenderer.cardImageUrl(card.rank, card.suit);
    image.alt = card.toString();
    image.draggable = false;
    cardElement.appendChild(image);
    return cardElement;
  }
}
