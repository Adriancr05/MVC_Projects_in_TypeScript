/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 10 2026
 * @desc Unit tests for IntegralModel.
 */

import { IntegralModel } from '../model/IntegralModel.js';

describe('IntegralModel', () => {

  let model: IntegralModel;

  beforeEach(() => {
    model = new IntegralModel();
  });

  // ── evaluateAt ──────────────────────────────────────────────────────

  describe('evaluateAt', () => {
    test('evaluates sin(0) = 0', () => {
      model.compute('sin(x)', 0, Math.PI, 5);
      expect(model.evaluateAt(0)).toBeCloseTo(0, 10);
    });

    test('evaluates x^2 at x=3 = 9', () => {
      model.compute('x^2', 0, 3, 5);
      expect(model.evaluateAt(3)).toBeCloseTo(9, 10);
    });

    test('evaluates constant 1 at any x', () => {
      model.compute('1', 0, 1, 5);
      expect(model.evaluateAt(42)).toBeCloseTo(1, 10);
    });
  });

  // ── compute — exact results ─────────────────────────────────────────

  describe('compute — exact trapezoidal results', () => {

    test('integral of 1 from 0 to 1 with any steps = exactly 1', () => {
      for (const n of [1, 5, 10, 100]) {
        model.compute('1', 0, 1, n);
        const state = model.getState();
        expect(state.result).toBeCloseTo(1, 10);
      }
    });

    test('integral of x from 0 to 1 (trapezoidal is exact for linear) = 0.5', () => {
      model.compute('x', 0, 1, 10);
      expect(model.getState().result).toBeCloseTo(0.5, 10);
    });

    test('integral of x from 0 to 1 with n=1 step = 0.5', () => {
      model.compute('x', 0, 1, 1);
      expect(model.getState().result).toBeCloseTo(0.5, 10);
    });

    test('integral of 2*x from 0 to 3 = 9', () => {
      model.compute('2*x', 0, 3, 20);
      expect(model.getState().result).toBeCloseTo(9, 10);
    });

    test('integral of constant 5 from -2 to 3 = 25', () => {
      model.compute('5', -2, 3, 10);
      expect(model.getState().result).toBeCloseTo(25, 10);
    });
  });

  // ── compute — approximation quality ────────────────────────────────

  describe('compute — trapezoidal approximation quality', () => {

    test('integral of sin(x) from 0 to π converges to 2 as n increases', () => {
      model.compute('sin(x)', 0, Math.PI, 1000);
      expect(model.getState().result).toBeCloseTo(2, 3);
    });

    test('integral of x^2 from 0 to 1 converges to 1/3', () => {
      model.compute('x^2', 0, 1, 10000);
      expect(model.getState().result).toBeCloseTo(1 / 3, 3);
    });

    test('integral of exp(x) from 0 to 1 converges to e-1', () => {
      model.compute('exp(x)', 0, 1, 10000);
      expect(model.getState().result).toBeCloseTo(Math.E - 1, 3);
    });
  });

  // ── compute — trapezoid data ────────────────────────────────────────

  describe('compute — trapezoid data', () => {

    test('produces exactly n trapezoids', () => {
      model.compute('sin(x)', 0, Math.PI, 7);
      expect(model.getState().trapezoids).toHaveLength(7);
    });

    test('with n=1 the trapezoid covers [from, to]', () => {
      model.compute('x', 2, 5, 1);
      const [trap] = model.getState().trapezoids;
      expect(trap.x0).toBeCloseTo(2, 10);
      expect(trap.x1).toBeCloseTo(5, 10);
    });

    test('total area equals sum of individual trapezoid areas', () => {
      model.compute('sin(x)', 0, Math.PI, 10);
      const state = model.getState();
      const sum = state.trapezoids.reduce((acc, t) => acc + t.area, 0);
      expect(state.result).toBeCloseTo(sum, 10);
    });
  });

  // ── compute — curve points ──────────────────────────────────────────

  describe('compute — curve points', () => {

    test('produces CURVE_SAMPLE_COUNT + 1 curve points for a valid expression', () => {
      model.compute('sin(x)', 0, Math.PI, 5);
      expect(model.getState().curvePoints).toHaveLength(IntegralModel.CURVE_SAMPLE_COUNT + 1);
    });

    test('first curve point x equals from', () => {
      model.compute('x^2', -1, 1, 5);
      expect(model.getState().curvePoints[0].x).toBeCloseTo(-1, 10);
    });

    test('last curve point x equals to', () => {
      model.compute('x^2', -1, 1, 5);
      const pts = model.getState().curvePoints;
      expect(pts[pts.length - 1].x).toBeCloseTo(1, 10);
    });
  });

  // ── compute — error handling ────────────────────────────────────────

  describe('compute — error handling', () => {

    test('sets error for invalid expression', () => {
      model.compute('sin(', 0, Math.PI, 5);
      const state = model.getState();
      expect(state.error).not.toBeNull();
      expect(state.result).toBeNull();
    });

    test('sets error for empty expression', () => {
      model.compute('', 0, 1, 5);
      expect(model.getState().error).not.toBeNull();
    });

    test('result is null when error occurs', () => {
      model.compute('foo(x)', 0, 1, 5);
      expect(model.getState().result).toBeNull();
    });

    test('clears previous error on subsequent valid compute', () => {
      model.compute('???invalid', 0, 1, 5);
      expect(model.getState().error).not.toBeNull();
      model.compute('cos(x)', 0, Math.PI, 5);
      expect(model.getState().error).toBeNull();
    });
  });

  // ── compute — step clamping ─────────────────────────────────────────

  describe('compute — step clamping', () => {

    test('clamps steps < 1 to 1', () => {
      model.compute('x', 0, 1, 0);
      expect(model.getState().steps).toBe(1);
      expect(model.getState().trapezoids).toHaveLength(1);
    });

    test('clamps negative steps to 1', () => {
      model.compute('x', 0, 1, -5);
      expect(model.getState().steps).toBe(1);
    });

    test('clamps steps above MAX_STEPS', () => {
      model.compute('x', 0, 1, IntegralModel.MAX_STEPS + 1);
      expect(model.getState().steps).toBe(IntegralModel.MAX_STEPS);
    });

    test('sets error when steps is not a number', () => {
      model.compute('x', 0, 1, NaN);
      expect(model.getState().error).not.toBeNull();
      expect(model.getState().result).toBeNull();
    });
  });

  // ── getState ────────────────────────────────────────────────────────

  describe('getState', () => {

    test('returns a snapshot with correct expression, from, to, steps', () => {
      model.compute('cos(x)', 1, 4, 8);
      const state = model.getState();
      expect(state.expression).toBe('cos(x)');
      expect(state.from).toBe(1);
      expect(state.to).toBe(4);
      expect(state.steps).toBe(8);
    });

    test('returned trapezoids array is a copy (mutation does not affect model)', () => {
      model.compute('x', 0, 1, 3);
      const state = model.getState();
      state.trapezoids.push({ x0: 99, x1: 100, y0: 0, y1: 0, area: 0 });
      expect(model.getState().trapezoids).toHaveLength(3);
    });
  });
});
