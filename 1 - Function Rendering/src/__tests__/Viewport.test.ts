/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc Unit tests for Viewport.
 */

import { Viewport } from '../model/Viewport.js';

describe('Viewport', () => {
  const viewport = new Viewport(-10, 10, -5, 5);

  test('maps the origin to the centre of the canvas', () => {
    expect(viewport.toCanvas(0, 0, 800, 400)).toEqual({ px: 400, py: 200 });
  });

  test('maps the corners of the window to the corners of the canvas', () => {
    expect(viewport.toCanvas(-10, 5, 800, 400)).toEqual({ px: 0, py: 0 });
    expect(viewport.toCanvas(10, -5, 800, 400)).toEqual({ px: 800, py: 400 });
  });

  test('toWorldX and toWorldY invert toCanvas', () => {
    const { px, py } = viewport.toCanvas(3.5, -1.25, 800, 400);
    expect(viewport.toWorldX(px, 800)).toBeCloseTo(3.5, 10);
    expect(viewport.toWorldY(py, 400)).toBeCloseTo(-1.25, 10);
  });

  test('rejects bounds where a minimum is not lower than its maximum', () => {
    expect(() => new Viewport(1, 1, 0, 1)).toThrow();
    expect(() => new Viewport(0, 1, 2, -2)).toThrow();
  });
});
