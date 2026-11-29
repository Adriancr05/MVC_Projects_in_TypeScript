/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc Card - Represents a single playing card from the standard 52-card deck.
 */

/** One of the four French suits. */
export type Suit = 'spades' | 'hearts' | 'diamonds' | 'clubs';
/** One of the thirteen ranks, from Ace to King. */
export type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

/** Represents one card of the standard French 52-card deck. */
export class Card {
  private static readonly SUIT_SYMBOLS: Record<Suit, string> = {
    spades: '♠',
    hearts: '♥',
    diamonds: '♦',
    clubs: '♣',
  };

  private static readonly RANK_CHIP_VALUES: Record<Rank, number> = {
    A: 11, '2': 2, '3': 3, '4': 4, '5': 5,
    '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
    J: 10, Q: 10, K: 10,
  };

  private static readonly RANK_ORDER: Record<Rank, number> = {
    A: 14, '2': 2, '3': 3, '4': 4, '5': 5,
    '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
    J: 11, Q: 12, K: 13,
  };

  /**
   * Creates a new Card.
   * @param suit - The suit of the card.
   * @param rank - The rank of the card.
   */
  constructor(
    public readonly suit: Suit,
    public readonly rank: Rank,
  ) {}

  /** @returns Chips the card adds when played: 2–10 face value, J/Q/K 10, A 11. */
  getChipValue(): number { return Card.RANK_CHIP_VALUES[this.rank]; }

  /** @returns Numeric order of the rank used for sorting and straights: 2–10, J 11, Q 12, K 13, A 14. */
  getRank(): number { return Card.RANK_ORDER[this.rank]; }

  /** @returns Unicode symbol of the suit (♠ ♥ ♦ ♣). */
  getSuit(): string { return Card.SUIT_SYMBOLS[this.suit]; }

  /** @returns Whether the card is a heart or a diamond. */
  isRed(): boolean { return this.suit === 'hearts' || this.suit === 'diamonds'; }

  /**
   * Returns a compact string representation, e.g. "A♠" or "10♥".
   * @returns Rank followed by suit symbol.
   */
  toString(): string {
    return `${this.rank}${this.getSuit()}`;
  }
}
