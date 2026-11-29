/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc Unit tests for the Deck class.
 */

import { Deck } from '../model/Deck.js';

describe('Deck', () => {
  describe('constructor', () => {
    it('creates exactly 52 cards', () => {
      const deck = new Deck();
      expect(deck.getRemaining()).toBe(52);
    });

    it('creates all 4 suits × 13 ranks without duplicates', () => {
      const deck = new Deck();
      const all  = deck.deal(52);
      const keys = new Set(all.map((c) => `${c.suit}:${c.rank}`));
      expect(keys.size).toBe(52);
    });
  });

  describe('deal', () => {
    it('returns the requested number of cards', () => {
      const deck = new Deck();
      const hand = deck.deal(8);
      expect(hand.length).toBe(8);
    });

    it('reduces remaining count by the number of cards dealt', () => {
      const deck = new Deck();
      deck.deal(8);
      expect(deck.getRemaining()).toBe(44);
    });

    it('deals fewer cards when the request exceeds remaining', () => {
      const deck = new Deck();
      deck.deal(50);
      const last = deck.deal(5);
      expect(last.length).toBe(2);
      expect(deck.getRemaining()).toBe(0);
    });

    it('returns an empty array when the deck is exhausted', () => {
      const deck = new Deck();
      deck.deal(52);
      expect(deck.deal(1)).toEqual([]);
    });

    it('does not return the same card twice across successive deals', () => {
      const deck   = new Deck();
      const first  = deck.deal(26);
      const second = deck.deal(26);
      const all    = [...first, ...second];
      const keys   = new Set(all.map((c) => `${c.suit}:${c.rank}`));
      expect(keys.size).toBe(52);
    });
  });

  describe('remaining', () => {
    it('decrements correctly after multiple deals', () => {
      const deck = new Deck();
      deck.deal(5);
      expect(deck.getRemaining()).toBe(47);
      deck.deal(10);
      expect(deck.getRemaining()).toBe(37);
      deck.deal(37);
      expect(deck.getRemaining()).toBe(0);
    });
  });
});
