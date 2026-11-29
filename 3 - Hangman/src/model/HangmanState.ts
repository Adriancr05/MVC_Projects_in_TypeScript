/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 27 2026
 * @desc HangmanState — data types shared by the model, the view and the controller.
 */

/** Possible outcomes of a letter guess. */
export type GuessResult = 'correct' | 'incorrect' | 'already-guessed' | 'won' | 'lost' | 'game-over';

/** Status of the current game. */
export type GameStatus = 'playing' | 'won' | 'lost';

/** Immutable snapshot of the game passed to the view. */
export interface HangmanState {
  /** One entry per character of the word: the letter if guessed, `'_'` if hidden, `' '` for spaces. */
  revealed: readonly string[];
  /** Guessed letters that appear in the word. */
  correctLetters: ReadonlySet<string>;
  /** Guessed letters that do not appear in the word. */
  wrongLetters: ReadonlySet<string>;
  /** Number of wrong guesses so far. */
  wrongGuesses: number;
  /** Number of wrong guesses that ends the game. */
  maxWrong: number;
  /** Status of the game. */
  status: GameStatus;
  /** The secret word, revealed only once the game is over (otherwise `null`). */
  secretWord: string | null;
}
