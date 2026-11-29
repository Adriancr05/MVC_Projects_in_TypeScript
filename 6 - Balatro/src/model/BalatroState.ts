/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc BalatroState — immutable snapshot of the game passed to the view.
 */

import { Card } from './Card.js';
import { HandResult } from './HandEvaluator.js';

/** Immutable snapshot of the game passed to the view. */
export interface BalatroState {
  /** Cards currently in the player's hand. */
  hand: readonly Card[];
  /** Indices (into `hand`) of the selected cards. */
  selectedIndices: ReadonlySet<number>;
  /** Chips accumulated so far. */
  score: number;
  /** Chips needed to clear the Small Blind. */
  target: number;
  /** Hands that can still be played. */
  handsLeft: number;
  /** Discards that can still be used. */
  discardsLeft: number;
  /** Cards left in the deck. */
  deckRemaining: number;
  /** Whether the game has ended. */
  gameOver: boolean;
  /** Whether the player reached the target. */
  won: boolean;
  /** Hand type of the last played hand, or `null`. */
  lastHandResult: HandResult | null;
  /** Chips scored by the last played hand. */
  lastPlayScore: number;
  /** Live evaluation of the selected cards, or `null` when nothing is selected. */
  currentPreview: HandResult | null;
}
