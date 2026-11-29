/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 27 2026
 * @desc HangmanModel — chooses the secret word and applies the rules of the game.
 */

import { GameStatus, GuessResult, HangmanState } from './HangmanState.js';

/** Model of the Hangman game. */
export class HangmanModel {
  /** Wrong guesses allowed before losing (head, body, two arms, two legs). */
  static readonly MAX_WRONG = 6;

  /** Default word list: country names in English. */
  static readonly COUNTRIES: readonly string[] = [
    'Afghanistan', 'Albania', 'Andorra', 'Angola', 'Argentina', 'Armenia',
    'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bangladesh', 'Belarus',
    'Belgium', 'Belize', 'Benin', 'Bolivia', 'Bosnia', 'Botswana',
    'Brazil', 'Bulgaria', 'Cambodia', 'Cameroon', 'Canada', 'Chile',
    'China', 'Colombia', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic',
    'Denmark', 'Ecuador', 'Egypt', 'Estonia', 'Ethiopia', 'Finland',
    'France', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Guatemala',
    'Honduras', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran',
    'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan',
    'Jordan', 'Kazakhstan', 'Kenya', 'Kosovo', 'Kuwait', 'Latvia',
    'Lebanon', 'Libya', 'Lithuania', 'Luxembourg', 'Madagascar', 'Malaysia',
    'Mexico', 'Moldova', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique',
    'Namibia', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Nigeria',
    'Norway', 'Oman', 'Pakistan', 'Panama', 'Paraguay', 'Peru',
    'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia',
    'Serbia', 'Singapore', 'Slovakia', 'Slovenia', 'Somalia', 'South Africa',
    'Spain', 'Sudan', 'Sweden', 'Switzerland', 'Syria', 'Tanzania',
    'Thailand', 'Tunisia', 'Turkey', 'Ukraine', 'United Kingdom', 'Uruguay',
    'Venezuela', 'Vietnam', 'Yemen', 'Zimbabwe',
  ];

  private secretWord = '';
  private readonly guessedLetters: Set<string> = new Set();
  private wrongGuesses = 0;
  private status: GameStatus = 'playing';

  /**
   * Creates the model and starts the first game.
   * @param words - Words the secret word is chosen from (letters and spaces only).
   * @param random - Random number generator in [0, 1), injectable for testing.
   */
  constructor(
    private readonly words: readonly string[] = HangmanModel.COUNTRIES,
    private readonly random: () => number = Math.random,
  ) {
    this.newGame();
  }

  /** Starts a new game with a randomly chosen word. */
  newGame(): void {
    const index = Math.floor(this.random() * this.words.length);
    this.secretWord = this.words[index].toUpperCase();
    this.guessedLetters.clear();
    this.wrongGuesses = 0;
    this.status = 'playing';
  }

  /**
   * Processes a letter guess.
   * @param letter - Guessed letter (case-insensitive).
   * @returns The outcome of the guess.
   */
  guess(letter: string): GuessResult {
    if (this.status !== 'playing') return 'game-over';
    const normalized = letter.toUpperCase();
    if (this.guessedLetters.has(normalized)) return 'already-guessed';
    this.guessedLetters.add(normalized);

    if (this.secretWord.includes(normalized)) {
      if (this.isWordRevealed()) {
        this.status = 'won';
        return 'won';
      }
      return 'correct';
    }
    this.wrongGuesses++;
    if (this.wrongGuesses >= HangmanModel.MAX_WRONG) {
      this.status = 'lost';
      return 'lost';
    }
    return 'incorrect';
  }

  /**
   * Returns a snapshot of the game.
   * @returns Immutable {@link HangmanState}.
   */
  getState(): HangmanState {
    const guessed = [...this.guessedLetters];
    return {
      revealed: this.secretWord.split('').map((char) =>
        char === ' ' || this.guessedLetters.has(char) ? char : '_'),
      correctLetters: new Set(guessed.filter((letter) => this.secretWord.includes(letter))),
      wrongLetters: new Set(guessed.filter((letter) => !this.secretWord.includes(letter))),
      wrongGuesses: this.wrongGuesses,
      maxWrong: HangmanModel.MAX_WRONG,
      status: this.status,
      secretWord: this.status === 'playing' ? null : this.secretWord,
    };
  }

  /** @returns Whether every letter of the secret word has been guessed. */
  private isWordRevealed(): boolean {
    return [...this.secretWord].every((char) => char === ' ' || this.guessedLetters.has(char));
  }
}
