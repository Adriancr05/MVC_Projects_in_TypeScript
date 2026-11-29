/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc BalatroModel - Central model that holds all game state for the Balatro Small Blind.
 */

import { Card } from './Card.js';
import { Deck } from './Deck.js';
import { BalatroState } from './BalatroState.js';
import { HandEvaluator, HandResult } from './HandEvaluator.js';

/** Main model for the Balatro Small Blind level. */
export class BalatroModel {
  private readonly HAND_SIZE = 8;
  private readonly TARGET = 300;
  private readonly MAX_HANDS = 3;
  private readonly MAX_DISCARDS = 3;
  private readonly MAX_SELECT = 5;

  private deck: Deck = new Deck();
  private hand: Card[] = [];
  private selectedIndices: Set<number> = new Set();
  private score = 0;
  private handsLeft = this.MAX_HANDS;
  private discardsLeft = this.MAX_DISCARDS;
  private gameOver = false;
  private won = false;
  private lastHandResult: HandResult | null = null;
  private lastPlayScore = 0;

  /** Creates a new BalatroModel and deals the initial 8-card hand. */
  constructor() {
    this.hand = this.deck.deal(this.HAND_SIZE);
  }

  /**
   * Returns a complete snapshot of the current game state.
   * @returns Read-only game state snapshot.
   */
  getState(): BalatroState {
    return {
      hand: [...this.hand],
      selectedIndices: new Set(this.selectedIndices),
      score: this.score,
      target: this.TARGET,
      handsLeft: this.handsLeft,
      discardsLeft: this.discardsLeft,
      deckRemaining: this.deck.getRemaining(),
      gameOver: this.gameOver,
      won: this.won,
      lastHandResult: this.lastHandResult,
      lastPlayScore: this.lastPlayScore,
      currentPreview: this.previewCurrentHand(),
    };
  }

  /**
   * Returns the currently selected cards as an ordered array.
   * @returns Cards at the selected indices in ascending index order.
   */
  getSelectedCards(): Card[] {
    return [...this.selectedIndices]
      .sort((a, b) => a - b)
      .map((i) => this.hand[i]);
  }

  /**
   * Evaluates the selected cards without committing any play.
   * @returns Live HandResult preview, or null when nothing is selected.
   */
  previewCurrentHand(): HandResult | null {
    const selected = this.getSelectedCards();
    if (selected.length === 0) return null;
    return HandEvaluator.evaluate(selected);
  }

  /**
   * Toggles the selection of the card at the given hand index.
   * @param index - 0-based index in the hand array.
   * @returns True if the toggle succeeded, false otherwise.
   */
  toggleCardSelection(index: number): boolean {
    if (this.gameOver || index < 0 || index >= this.hand.length) return false;
    if (this.selectedIndices.has(index)) {
      this.selectedIndices.delete(index);
      return true;
    }
    if (this.selectedIndices.size >= this.MAX_SELECT) return false;
    this.selectedIndices.add(index);
    return true;
  }

  /**
   * Plays the currently selected cards as a poker hand.
   * @returns The HandResult for the played hand, or null if the play could not be made.
   */
  playHand(): HandResult | null {
    if (this.gameOver || this.handsLeft <= 0) return null;
    const selected = this.getSelectedCards();
    if (selected.length === 0) return null;

    const result = HandEvaluator.evaluate(selected);
    const roundScore = HandEvaluator.calculateScore(result, selected);

    this.score += roundScore;
    this.lastHandResult = result;
    this.lastPlayScore = roundScore;
    this.handsLeft--;
    this.removeSelectedAndRefill();

    if (this.score >= this.TARGET) {
      this.gameOver = true;
      this.won = true;
    } else if (this.handsLeft <= 0) {
      this.gameOver = true;
    }

    return result;
  }

  /**
   * Discards the currently selected cards and draws replacements from the deck.
   * @returns True if the discard was performed; false if not possible.
   */
  discard(): boolean {
    if (this.gameOver || this.discardsLeft <= 0) return false;
    const selected = this.getSelectedCards();
    if (selected.length === 0) return false;

    this.discardsLeft--;
    this.lastHandResult = null;
    this.lastPlayScore = 0;
    this.removeSelectedAndRefill();
    return true;
  }

  /** Sorts the hand by ascending rank order (2 … A) and clears the selection. */
  sortHand(): void {
    this.hand.sort((cardA, cardB) => cardA.getRank() - cardB.getRank());
    this.selectedIndices.clear();
  }

  /** Resets the model to a brand-new game with a fresh deck. */
  newGame(): void {
    this.deck = new Deck();
    this.selectedIndices = new Set();
    this.score = 0;
    this.handsLeft = this.MAX_HANDS;
    this.discardsLeft = this.MAX_DISCARDS;
    this.gameOver = false;
    this.won = false;
    this.lastHandResult = null;
    this.lastPlayScore = 0;
    this.hand = this.deck.deal(this.HAND_SIZE);
  }

  /** Removes cards at the selected indices from the hand */
  private removeSelectedAndRefill(): void {
    const indices = [...this.selectedIndices].sort((a, b) => b - a);
    for (const idx of indices) {
      this.hand.splice(idx, 1);
    }
    const newCards = this.deck.deal(indices.length);
    this.hand.push(...newCards);
    this.selectedIndices.clear();
  }
}
