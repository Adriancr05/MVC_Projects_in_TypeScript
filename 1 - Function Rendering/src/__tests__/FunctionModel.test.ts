/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc Unit tests for FunctionModel.
 */

import { FunctionModel } from '../model/FunctionModel.js';

describe('FunctionModel', () => {
  let model: FunctionModel;

  beforeEach(() => {
    model = new FunctionModel();
  });

  test('plots sin(x) by default', () => {
    const state = model.getState();
    expect(state.label).toBe('sin(x)');
    expect(state.error).toBeNull();
  });

  test('samples SAMPLE_COUNT + 1 points across the viewport', () => {
    const { samples, viewport } = model.getState();
    expect(samples).toHaveLength(FunctionModel.SAMPLE_COUNT + 1);
    expect(samples[0]?.x).toBeCloseTo(viewport.getXMin(), 10);
    expect(samples[samples.length - 1]?.x).toBeCloseTo(viewport.getXMax(), 10);
  });

  test('replaces the function with a valid expression', () => {
    expect(model.setExpression('2*x + 1')).toBe(true);
    const state = model.getState();
    expect(state.label).toBe('2*x + 1');
    expect(state.samples[0]?.y).toBeCloseTo(-19, 10);
  });

  test('keeps the previous function and reports an error for an invalid expression', () => {
    expect(model.setExpression('sin(')).toBe(false);
    const state = model.getState();
    expect(state.label).toBe('sin(x)');
    expect(state.error).not.toBeNull();
  });

  test('rejects empty expressions', () => {
    expect(model.setExpression('   ')).toBe(false);
    expect(model.getState().error).not.toBeNull();
  });

  test('clears the error after a valid expression', () => {
    model.setExpression('???');
    model.setExpression('cos(x)');
    expect(model.getState().error).toBeNull();
  });

  test('marks undefined points as null', () => {
    model.setExpression('sqrt(x)');
    const { samples } = model.getState();
    expect(samples[0]).toBeNull();
    expect(samples[samples.length - 1]).not.toBeNull();
  });

  test('changes the viewport', () => {
    model.setViewport(0, 1, 0, 1);
    const { viewport } = model.getState();
    expect(viewport.getXMin()).toBe(0);
    expect(viewport.getYMax()).toBe(1);
  });
});
