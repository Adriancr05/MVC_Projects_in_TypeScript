/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 22 2026
 * @desc Unit tests for LissajousModel.
 */

import { LissajousModel } from '../model/LissajousModel.js';
import { CurveParams } from '../model/LissajousState.js';

const PARAMS: CurveParams = { amplitudeX: 100, amplitudeY: 50, frequencyX: 3, frequencyY: 2, phaseShift: 0 };

describe('LissajousModel', () => {
  let model: LissajousModel;

  beforeEach(() => {
    model = new LissajousModel(PARAMS);
  });

  test('samples STEPS + 1 points of the curve', () => {
    expect(model.getState().curve).toHaveLength(LissajousModel.STEPS + 1);
  });

  test('every point lies inside the A × B rectangle', () => {
    for (const { x, y } of model.getState().curve) {
      expect(Math.abs(x)).toBeLessThanOrEqual(100 + 1e-9);
      expect(Math.abs(y)).toBeLessThanOrEqual(50 + 1e-9);
    }
  });

  test('with φ = 0 the curve starts at the origin', () => {
    const [first] = model.getState().curve;
    expect(first.x).toBeCloseTo(0, 10);
    expect(first.y).toBeCloseTo(0, 10);
  });

  test('φ is measured in multiples of π radians', () => {
    model.setParam('phaseShift', 0.5);
    expect(model.getState().curve[0].x).toBeCloseTo(100, 10); // A·sin(π/2) = A
  });

  test('a = b with φ = 0.5 draws an ellipse', () => {
    const ellipse = new LissajousModel({ ...PARAMS, frequencyX: 1, frequencyY: 1, phaseShift: 0.5 });
    for (const { x, y } of ellipse.getState().curve) {
      expect((x / 100) ** 2 + (y / 50) ** 2).toBeCloseTo(1, 10);
    }
  });

  test('ignores non-finite values', () => {
    model.setParam('amplitudeX', NaN);
    expect(model.getState().params.amplitudeX).toBe(100);
  });

  test('tick advances the animated phase only while animating', () => {
    model.tick(2);
    expect(model.getState().animatedPhase).toBeCloseTo(2 * LissajousModel.ANIMATION_SPEED, 10);
    model.setAnimating(false);
    const frozen = model.getState().animatedPhase;
    model.tick(2);
    expect(model.getState().animatedPhase).toBeCloseTo(frozen, 10);
  });

  test('stopping the animation keeps the animated phase as the chosen phase', () => {
    model.tick(4);
    const phase = model.getState().animatedPhase;
    model.setAnimating(false);
    expect(model.getState().params.phaseShift).toBeCloseTo(phase, 10);
  });

  test('the animated phase wraps to [0, 2)', () => {
    model.setParam('phaseShift', 1.99);
    model.tick(1);
    const { animatedPhase } = model.getState();
    expect(animatedPhase).toBeGreaterThanOrEqual(0);
    expect(animatedPhase).toBeLessThan(2);
  });
});
