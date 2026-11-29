/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc Unit tests for the HandEvaluator class.
 */

import { Card, Suit, Rank } from '../model/Card.js';
import { HandEvaluator } from '../model/HandEvaluator.js';

const card = (rank: Rank, suit: Suit): Card => new Card(suit, rank);

describe('HandEvaluator', () => {
  describe('hasPair', () => {
    it('detects two cards of the same rank', () => {
      expect(HandEvaluator.hasPair([card('A', 'spades'), card('A', 'hearts')])).toBe(true);
    });

    it('returns false when all ranks differ', () => {
      expect(HandEvaluator.hasPair([card('A', 'spades'), card('2', 'hearts'), card('3', 'clubs')])).toBe(false);
    });
  });

  describe('hasTwoPair', () => {
    it('detects two distinct pairs', () => {
      const cards = [card('A','spades'), card('A','hearts'), card('K','spades'), card('K','hearts')];
      expect(HandEvaluator.hasTwoPair(cards)).toBe(true);
    });

    it('returns false when only one pair exists', () => {
      const cards = [card('A','spades'), card('A','hearts'), card('K','spades'), card('2','clubs')];
      expect(HandEvaluator.hasTwoPair(cards)).toBe(false);
    });
  });

  describe('hasThreeOfAKind', () => {
    it('detects three cards of the same rank', () => {
      const cards = [card('A','spades'), card('A','hearts'), card('A','clubs')];
      expect(HandEvaluator.hasThreeOfAKind(cards)).toBe(true);
    });

    it('returns false with only a pair', () => {
      expect(HandEvaluator.hasThreeOfAKind([card('A','spades'), card('A','hearts')])).toBe(false);
    });
  });

  describe('hasStraight', () => {
    it('detects a mid-range straight (3-4-5-6-7)', () => {
      const cards = [card('3','spades'), card('4','hearts'), card('5','clubs'), card('6','diamonds'), card('7','spades')];
      expect(HandEvaluator.hasStraight(cards)).toBe(true);
    });

    it('detects the ace-low straight (A-2-3-4-5)', () => {
      const cards = [card('A','spades'), card('2','hearts'), card('3','clubs'), card('4','diamonds'), card('5','spades')];
      expect(HandEvaluator.hasStraight(cards)).toBe(true);
    });

    it('detects the ace-high straight (10-J-Q-K-A)', () => {
      const cards = [card('10','spades'), card('J','hearts'), card('Q','clubs'), card('K','diamonds'), card('A','spades')];
      expect(HandEvaluator.hasStraight(cards)).toBe(true);
    });

    it('returns false for a non-consecutive set', () => {
      const cards = [card('2','spades'), card('3','hearts'), card('4','clubs'), card('5','diamonds'), card('7','spades')];
      expect(HandEvaluator.hasStraight(cards)).toBe(false);
    });

    it('returns false with fewer than 5 cards', () => {
      const cards = [card('2','spades'), card('3','hearts'), card('4','clubs'), card('5','diamonds')];
      expect(HandEvaluator.hasStraight(cards)).toBe(false);
    });
  });

  describe('hasFlush', () => {
    it('detects five cards of the same suit', () => {
      const cards = [card('2','spades'), card('5','spades'), card('8','spades'), card('J','spades'), card('A','spades')];
      expect(HandEvaluator.hasFlush(cards)).toBe(true);
    });

    it('returns false when suits are mixed', () => {
      const cards = [card('2','spades'), card('5','hearts'), card('8','spades'), card('J','spades'), card('A','spades')];
      expect(HandEvaluator.hasFlush(cards)).toBe(false);
    });

    it('returns false with fewer than 5 cards even if all same suit', () => {
      const cards = [card('2','clubs'), card('5','clubs'), card('8','clubs'), card('J','clubs')];
      expect(HandEvaluator.hasFlush(cards)).toBe(false);
    });
  });

  describe('hasFullHouse', () => {
    it('detects three of a kind + pair', () => {
      const cards = [card('A','spades'), card('A','hearts'), card('A','clubs'), card('K','spades'), card('K','hearts')];
      expect(HandEvaluator.hasFullHouse(cards)).toBe(true);
    });

    it('returns false for three-of-a-kind without a pair', () => {
      const cards = [card('A','spades'), card('A','hearts'), card('A','clubs'), card('K','spades'), card('2','hearts')];
      expect(HandEvaluator.hasFullHouse(cards)).toBe(false);
    });
  });

  describe('hasFourOfAKind', () => {
    it('detects four cards of the same rank', () => {
      const cards = [card('A','spades'), card('A','hearts'), card('A','clubs'), card('A','diamonds')];
      expect(HandEvaluator.hasFourOfAKind(cards)).toBe(true);
    });

    it('returns false with only three of a kind', () => {
      const cards = [card('A','spades'), card('A','hearts'), card('A','clubs'), card('K','diamonds')];
      expect(HandEvaluator.hasFourOfAKind(cards)).toBe(false);
    });
  });

  describe('hasStraightFlush', () => {
    it('detects a straight flush (same suit + consecutive)', () => {
      const cards = [card('2','clubs'), card('3','clubs'), card('4','clubs'), card('5','clubs'), card('6','clubs')];
      expect(HandEvaluator.hasStraightFlush(cards)).toBe(true);
    });

    it('returns false for a flush that is not a straight', () => {
      const cards = [card('2','clubs'), card('4','clubs'), card('6','clubs'), card('8','clubs'), card('10','clubs')];
      expect(HandEvaluator.hasStraightFlush(cards)).toBe(false);
    });

    it('returns false for a straight that is not a flush', () => {
      const cards = [card('2','clubs'), card('3','hearts'), card('4','clubs'), card('5','clubs'), card('6','clubs')];
      expect(HandEvaluator.hasStraightFlush(cards)).toBe(false);
    });
  });

  describe('evaluate', () => {
    it('returns High Card for a single card', () => {
      const result = HandEvaluator.evaluate([card('A', 'spades')]);
      expect(result.type).toBe('High Card');
      expect(result.baseChips).toBe(5);
      expect(result.multiplier).toBe(1);
    });

    it('returns Pair for two matching ranks', () => {
      expect(HandEvaluator.evaluate([card('A','spades'), card('A','hearts')]).type).toBe('Pair');
    });

    it('returns Two Pair', () => {
      const cards = [card('A','spades'), card('A','hearts'), card('K','spades'), card('K','hearts'), card('2','clubs')];
      expect(HandEvaluator.evaluate(cards).type).toBe('Two Pair');
    });

    it('returns Three of a Kind', () => {
      const cards = [card('A','spades'), card('A','hearts'), card('A','clubs'), card('K','spades'), card('2','hearts')];
      expect(HandEvaluator.evaluate(cards).type).toBe('Three of a Kind');
    });

    it('returns Straight', () => {
      const cards = [card('2','spades'), card('3','hearts'), card('4','clubs'), card('5','diamonds'), card('6','spades')];
      expect(HandEvaluator.evaluate(cards).type).toBe('Straight');
    });

    it('returns Flush', () => {
      const cards = [card('2','clubs'), card('4','clubs'), card('6','clubs'), card('8','clubs'), card('10','clubs')];
      expect(HandEvaluator.evaluate(cards).type).toBe('Flush');
    });

    it('returns Full House', () => {
      const cards = [card('A','spades'), card('A','hearts'), card('A','clubs'), card('K','spades'), card('K','hearts')];
      expect(HandEvaluator.evaluate(cards).type).toBe('Full House');
    });

    it('returns Four of a Kind and prefers it over lower hands', () => {
      const cards = [card('A','spades'), card('A','hearts'), card('A','clubs'), card('A','diamonds'), card('K','spades')];
      const result = HandEvaluator.evaluate(cards);
      expect(result.type).toBe('Four of a Kind');
      expect(result.baseChips).toBe(60);
      expect(result.multiplier).toBe(7);
    });

    it('returns Straight Flush with correct values', () => {
      const cards = [card('2','clubs'), card('3','clubs'), card('4','clubs'), card('5','clubs'), card('6','clubs')];
      const result = HandEvaluator.evaluate(cards);
      expect(result.type).toBe('Straight Flush');
      expect(result.baseChips).toBe(100);
      expect(result.multiplier).toBe(8);
    });
  });

  describe('calculateScore', () => {
    it('computes (baseChips + cardChips) × multiplier for a Pair of Aces', () => {
      const cards  = [card('A','spades'), card('A','hearts')];
      const result = HandEvaluator.evaluate(cards);
      expect(HandEvaluator.calculateScore(result, cards)).toBe(64);
    });

    it('computes correctly for a High Card (single 5)', () => {
      const cards  = [card('5', 'spades')];
      const result = HandEvaluator.evaluate(cards);
      expect(HandEvaluator.calculateScore(result, cards)).toBe(10);
    });

    it('accumulates all card chip values in the total', () => {
      const cards  = [card('K','spades'), card('K','hearts'), card('K','clubs')];
      const result = HandEvaluator.evaluate(cards);
      expect(HandEvaluator.calculateScore(result, cards)).toBe(180);
    });
  });
});
