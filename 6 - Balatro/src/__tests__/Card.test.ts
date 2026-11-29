/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc Unit tests for the Card class.
 */

import { Card } from '../model/Card.js';

describe('Card', () => {
  describe('getChipValue()', () => {
    it('returns the face value for numeric cards 2–9', () => {
      expect(new Card('spades', '2').getChipValue()).toBe(2);
      expect(new Card('hearts', '5').getChipValue()).toBe(5);
      expect(new Card('clubs',  '9').getChipValue()).toBe(9);
    });

    it('returns 10 for the 10 card', () => {
      expect(new Card('diamonds', '10').getChipValue()).toBe(10);
    });

    it('returns 10 for face cards J, Q and K', () => {
      expect(new Card('spades', 'J').getChipValue()).toBe(10);
      expect(new Card('spades', 'Q').getChipValue()).toBe(10);
      expect(new Card('spades', 'K').getChipValue()).toBe(10);
    });

    it('returns 11 for an Ace', () => {
      expect(new Card('spades',   'A').getChipValue()).toBe(11);
      expect(new Card('diamonds', 'A').getChipValue()).toBe(11);
    });
  });

  describe('getRank()', () => {
    it('returns 14 for Ace (high)', () => {
      expect(new Card('spades', 'A').getRank()).toBe(14);
    });

    it('returns the correct numeric order for 2–10', () => {
      expect(new Card('hearts', '2').getRank()).toBe(2);
      expect(new Card('hearts', '7').getRank()).toBe(7);
      expect(new Card('hearts', '10').getRank()).toBe(10);
    });

    it('returns 11, 12, 13 for J, Q, K respectively', () => {
      expect(new Card('clubs', 'J').getRank()).toBe(11);
      expect(new Card('clubs', 'Q').getRank()).toBe(12);
      expect(new Card('clubs', 'K').getRank()).toBe(13);
    });
  });

  describe('isRed()', () => {
    it('returns true for hearts and diamonds', () => {
      expect(new Card('hearts',   'A').isRed()).toBe(true);
      expect(new Card('diamonds', 'A').isRed()).toBe(true);
    });

    it('returns false for spades and clubs', () => {
      expect(new Card('spades', 'A').isRed()).toBe(false);
      expect(new Card('clubs',  'A').isRed()).toBe(false);
    });
  });

  describe('suitSymbol', () => {
    it('returns ♠ for spades', ()   => expect(new Card('spades',   'A').getSuit()).toBe('♠'));
    it('returns ♥ for hearts', ()   => expect(new Card('hearts',   'A').getSuit()).toBe('♥'));
    it('returns ♦ for diamonds', () => expect(new Card('diamonds', 'A').getSuit()).toBe('♦'));
    it('returns ♣ for clubs', ()    => expect(new Card('clubs',    'A').getSuit()).toBe('♣'));
  });

  describe('toString', () => {
    it('concatenates rank and suit symbol', () => {
      expect(new Card('spades',   'A').toString()).toBe('A♠');
      expect(new Card('hearts',   'K').toString()).toBe('K♥');
      expect(new Card('diamonds', '10').toString()).toBe('10♦');
      expect(new Card('clubs',    '2').toString()).toBe('2♣');
    });
  });
});
