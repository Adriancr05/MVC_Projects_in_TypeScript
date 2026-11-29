/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc Unit tests for HardcodedFunction and UserFunction.
 */

import { UserFunction } from '../model/UserFunction.js';
import { HardcodedFunction } from '../model/HardcodedFunction.js';

describe('HardcodedFunction', () => {
  test('evaluates its formula and returns its label', () => {
    const square = new HardcodedFunction('x^2', (x) => x * x);
    expect(square.evaluate(3)).toBe(9);
    expect(square.getLabel()).toBe('x^2');
  });
});

describe('UserFunction', () => {
  test('evaluates a mathjs expression', () => {
    const fn = new UserFunction('x^2 - 3');
    expect(fn.evaluate(2)).toBeCloseTo(1, 10);
    expect(fn.getLabel()).toBe('x^2 - 3');
  });

  test('supports built-in functions such as sin and exp', () => {
    expect(new UserFunction('sin(x)').evaluate(Math.PI / 2)).toBeCloseTo(1, 10);
    expect(new UserFunction('exp(x)').evaluate(0)).toBeCloseTo(1, 10);
  });

  test('returns NaN where the result is not a real number', () => {
    expect(new UserFunction('sqrt(x)').evaluate(-1)).toBeNaN();
  });

  test('throws on syntax errors', () => {
    expect(() => new UserFunction('sin(')).toThrow();
  });

  test('throws on unknown symbols', () => {
    expect(() => new UserFunction('y + 1')).toThrow();
  });
});
