/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc HandEvaluator - Evaluates poker hands and computes Balatro scores.
 */

import { Card } from './Card.js';

/** Poker hands recognised by the evaluator, from lowest to highest. */
export type HandType =
  | 'High Card'
  | 'Pair'
  | 'Two Pair'
  | 'Three of a Kind'
  | 'Straight'
  | 'Flush'
  | 'Full House'
  | 'Four of a Kind'
  | 'Straight Flush';

/** Result of evaluating a poker hand, including base chips and multiplier. */
export interface HandResult {
  type: HandType;
  baseChips: number;
  multiplier: number;
}

/** Static utility class that evaluates poker hands and computes Balatro scores. */
export class HandEvaluator {
  private static readonly HAND_VALUES: Record<HandType, { baseChips: number; multiplier: number }> = {
    'High Card':       { baseChips: 5,   multiplier: 1 },
    'Pair':            { baseChips: 10,  multiplier: 2 },
    'Two Pair':        { baseChips: 20,  multiplier: 2 },
    'Three of a Kind': { baseChips: 30,  multiplier: 3 },
    'Straight':        { baseChips: 30,  multiplier: 4 },
    'Flush':           { baseChips: 35,  multiplier: 4 },
    'Full House':      { baseChips: 40,  multiplier: 4 },
    'Four of a Kind':  { baseChips: 60,  multiplier: 7 },
    'Straight Flush':  { baseChips: 100, multiplier: 8 },
  };

  /**
   * Evaluates a set of selected cards and returns the highest-value poker hand.
   * @param cards - Between 1 and 5 cards to evaluate.
   * @returns HandResult with the hand type, base chips, and multiplier.
   */
  static evaluate(cards: Card[]): HandResult {
    let type: HandType = 'High Card';
    if (cards.length >= 5 && HandEvaluator.hasStraightFlush(cards)) {
      type = 'Straight Flush';
    } else if (HandEvaluator.hasFourOfAKind(cards)) {
      type = 'Four of a Kind';
    } else if (HandEvaluator.hasFullHouse(cards)) {
      type = 'Full House';
    } else if (cards.length >= 5 && HandEvaluator.hasFlush(cards)) {
      type = 'Flush';
    } else if (cards.length >= 5 && HandEvaluator.hasStraight(cards)) {
      type = 'Straight';
    } else if (HandEvaluator.hasThreeOfAKind(cards)) {
      type = 'Three of a Kind';
    } else if (HandEvaluator.hasTwoPair(cards)) {
      type = 'Two Pair';
    } else if (HandEvaluator.hasPair(cards)) {
      type = 'Pair';
    }
    return { type, ...HandEvaluator.HAND_VALUES[type] };
  }

  /**
   * Computes the Balatro score for a played hand.
   * @param result - The evaluated hand result.
   * @param cards - The cards that were played.
   * @returns Total chip score for this play.
   */
  static calculateScore(result: HandResult, cards: Card[]): number {
    const cardChips = cards.reduce((sum, card) => sum + card.getChipValue(), 0);
    return (result.baseChips + cardChips) * result.multiplier;
  }

  /**
   * Builds a map from rankOrder to count of cards with that rank.
   * @param cards - Cards to analyze.
   * @returns Map of rankOrder → occurrence count.
   */
  private static getRankCounts(cards: Card[]): Map<number, number> {
    const counts = new Map<number, number>();
    for (const card of cards) {
      counts.set(card.getRank(), (counts.get(card.getRank()) ?? 0) + 1);
    }
    return counts;
  }

  /**
   * Checks whether the cards contain at least one pair.
   * @param cards - Cards to inspect.
   * @returns True if at least two cards share the same rank.
   */
  static hasPair(cards: Card[]): boolean {
    const counts = HandEvaluator.getRankCounts(cards);
    return [...counts.values()].some((card) => card >= 2);
  }

  /**
   * Checks whether the cards contain two distinct pairs.
   * @param cards - Cards to inspect.
   * @returns True if at least two different ranks appear two or more times.
   */
  static hasTwoPair(cards: Card[]): boolean {
    const counts = HandEvaluator.getRankCounts(cards);
    return [...counts.values()].filter((card) => card >= 2).length >= 2;
  }

  /**
   * Checks whether the cards contain three of a kind.
   * @param cards - Cards to inspect.
   * @returns True if any rank appears three or more times.
   */
  static hasThreeOfAKind(cards: Card[]): boolean {
    const counts = HandEvaluator.getRankCounts(cards);
    return [...counts.values()].some((card) => card >= 3);
  }

  /**
   * Checks whether exactly 5 cards form a straight (five consecutive ranks).
   * @param cards - Exactly 5 cards to check.
   * @returns True if the 5 cards form a valid straight.
   */
  static hasStraight(cards: Card[]): boolean {
    if (cards.length < 5) return false;
    const orders = [...new Set(cards.map((card) => card.getRank()))].sort((cardA, cardB) => cardA - cardB);
    if (orders.length < 5) return false;
    for (let i = 0; i <= orders.length - 5; i++) {
      if (orders[i + 4] - orders[i] === 4) return true;
    }
    return (
      orders.includes(14) &&
      orders.includes(2) &&
      orders.includes(3) &&
      orders.includes(4) &&
      orders.includes(5)
    );
  }

  /**
   * Checks whether all 5 cards share the same suit (flush).
   * @param cards - Exactly 5 cards to check.
   * @returns True if all five cards have the same suit.
   */
  static hasFlush(cards: Card[]): boolean {
    if (cards.length < 5) return false;
    const firstSuit = cards[0].suit;
    return cards.every((card) => card.suit === firstSuit);
  }

  /**
   * Checks whether the cards contain a full house (three of a kind + pair).
   * @param cards - Cards to inspect.
   * @returns True if the cards contain both a three-of-a-kind and a pair.
   */
  static hasFullHouse(cards: Card[]): boolean {
    const counts = HandEvaluator.getRankCounts(cards);
    const vals = [...counts.values()];
    return vals.some((card) => card >= 3) && vals.filter((card) => card >= 2).length >= 2;
  }

  /**
   * Checks whether the cards contain four of a kind.
   * @param cards - Cards to inspect.
   * @returns True if any rank appears four or more times.
   */
  static hasFourOfAKind(cards: Card[]): boolean {
    const counts = HandEvaluator.getRankCounts(cards);
    return [...counts.values()].some((card) => card >= 4);
  }

  /**
   * Checks whether 5 cards form both a straight and a flush (straight flush).
   * @param cards - Exactly 5 cards to check.
   * @returns True if the cards form a straight flush.
   */
  static hasStraightFlush(cards: Card[]): boolean {
    return HandEvaluator.hasStraight(cards) && HandEvaluator.hasFlush(cards);
  }
}
