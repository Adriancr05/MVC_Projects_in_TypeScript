/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 27 2026
 * @desc Unit tests for HangmanModel.
 */

import { HangmanModel } from '../model/HangmanModel.js';

describe('HangmanModel', () => {
  /**
   * Creates a model whose secret word is always the given word.
   * @param word - Secret word.
   * @returns A new model.
   */
  const modelWith = (word: string): HangmanModel => new HangmanModel([word], () => 0);

  test('starts a game with every letter hidden', () => {
    const state = modelWith('Peru').getState();
    expect(state.revealed).toEqual(['_', '_', '_', '_']);
    expect(state.status).toBe('playing');
    expect(state.secretWord).toBeNull();
  });

  test('keeps spaces visible', () => {
    expect(modelWith('New Zealand').getState().revealed[3]).toBe(' ');
  });

  test('reveals every occurrence of a correct letter (case-insensitive)', () => {
    const model = modelWith('Canada');
    expect(model.guess('a')).toBe('correct');
    expect(model.getState().revealed).toEqual(['_', 'A', '_', 'A', '_', 'A']);
  });

  test('counts wrong guesses', () => {
    const model = modelWith('Peru');
    expect(model.guess('Z')).toBe('incorrect');
    const state = model.getState();
    expect(state.wrongGuesses).toBe(1);
    expect(state.wrongLetters.has('Z')).toBe(true);
  });

  test('ignores letters already guessed', () => {
    const model = modelWith('Peru');
    model.guess('Z');
    expect(model.guess('Z')).toBe('already-guessed');
    expect(model.getState().wrongGuesses).toBe(1);
  });

  test('is won when the whole word is revealed', () => {
    const model = modelWith('Cuba');
    ['C', 'U', 'B'].forEach((letter) => model.guess(letter));
    expect(model.guess('A')).toBe('won');
    expect(model.getState().status).toBe('won');
    expect(model.getState().secretWord).toBe('CUBA');
  });

  test('is lost after MAX_WRONG wrong guesses', () => {
    const model = modelWith('Peru');
    const results = ['Q', 'W', 'T', 'Y', 'I', 'O'].map((letter) => model.guess(letter));
    expect(results[HangmanModel.MAX_WRONG - 1]).toBe('lost');
    expect(model.getState().status).toBe('lost');
    expect(model.getState().secretWord).toBe('PERU');
  });

  test('rejects guesses once the game is over', () => {
    const model = modelWith('Cuba');
    ['C', 'U', 'B', 'A'].forEach((letter) => model.guess(letter));
    expect(model.guess('Z')).toBe('game-over');
  });

  test('newGame resets the guesses and the status', () => {
    const model = modelWith('Peru');
    model.guess('Z');
    model.guess('P');
    model.newGame();
    const state = model.getState();
    expect(state.wrongGuesses).toBe(0);
    expect(state.correctLetters.size).toBe(0);
    expect(state.revealed).toEqual(['_', '_', '_', '_']);
  });

  test('every default word contains only letters and spaces', () => {
    for (const word of HangmanModel.COUNTRIES) expect(word).toMatch(/^[A-Za-z ]+$/);
  });
});
