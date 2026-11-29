/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc Unit tests for ProjectileModel.
 */

import { ProjectileModel } from '../model/ProjectileModel.js';
import { LaunchParams } from '../model/ProjectileState.js';

const PARAMS: LaunchParams = {
  initialHeight: 0,
  initialSpeed: 20,
  angleDegrees: 45,
  drawTrajectory: true,
  color: '#90fb86',
};

describe('ProjectileModel', () => {
  let model: ProjectileModel;

  beforeEach(() => {
    model = new ProjectileModel();
  });

  test('starts empty', () => {
    const state = model.getState();
    expect(state.flight).toBeNull();
    expect(state.launches).toHaveLength(0);
    expect(state.inFlight).toBe(false);
    expect(model.hasScale()).toBe(false);
  });

  test('ignores non-positive scales', () => {
    model.setScale(0);
    expect(model.hasScale()).toBe(false);
    model.setScale(5);
    expect(model.getState().scale).toBe(5);
  });

  test('a launch puts a projectile in flight', () => {
    model.launch(PARAMS);
    const state = model.getState();
    expect(state.inFlight).toBe(true);
    expect(state.flight?.params).toEqual(PARAMS);
    expect(state.summary).toBeNull();
  });

  test('stores the launch and its summary when the projectile lands', () => {
    model.launch(PARAMS);
    while (model.tick(0.01));
    const state = model.getState();
    expect(state.inFlight).toBe(false);
    expect(state.launches).toHaveLength(1);
    expect(state.launches[0].color).toBe(PARAMS.color);
    expect(state.summary?.range).toBeCloseTo(40.77, 1);
  });

  test('tick does nothing without a launch', () => {
    expect(model.tick(0.1)).toBe(false);
  });

  test('successive launches accumulate', () => {
    for (const angle of [30, 60]) {
      model.launch({ ...PARAMS, angleDegrees: angle });
      while (model.tick(0.01));
    }
    expect(model.getState().launches).toHaveLength(2);
  });
});
