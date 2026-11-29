/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc Unit tests for Projectile.
 */

import { Projectile } from '../model/Projectile.js';

/**
 * Advances a projectile in small steps until it lands.
 * @param projectile - Projectile to simulate.
 */
function fly(projectile: Projectile): void {
  for (let i = 0; i < 1e6 && projectile.update(0.001); i++);
}

describe('Projectile', () => {
  test('starts at (0, h0)', () => {
    const projectile = new Projectile(10, 20, 45);
    expect(projectile.getPosition()).toEqual({ x: 0, y: 10 });
    expect(projectile.getPath()).toHaveLength(1);
  });

  test('lands at the theoretical range from ground level', () => {
    const projectile = new Projectile(0, 20, 45);
    fly(projectile);
    expect(projectile.isFinished()).toBe(true);
    expect(projectile.getPosition().y).toBe(0);
    expect(projectile.getRange()).toBeCloseTo((20 * 20) / Projectile.GRAVITY, 2);
    expect(projectile.getRange()).toBeCloseTo(projectile.getTheoreticalRange(), 2);
  });

  test('lands at the theoretical range from a height', () => {
    const projectile = new Projectile(30, 15, 30);
    fly(projectile);
    expect(projectile.getRange()).toBeCloseTo(projectile.getTheoreticalRange(), 2);
  });

  test('reaches the theoretical maximum height', () => {
    const projectile = new Projectile(5, 30, 60);
    fly(projectile);
    expect(projectile.getMaxHeight()).toBeCloseTo(projectile.getTheoreticalMaxHeight(), 2);
  });

  test('a horizontal launch never rises above its launch height', () => {
    const projectile = new Projectile(20, 10, 0);
    fly(projectile);
    expect(projectile.getMaxHeight()).toBe(20);
    expect(projectile.getTheoreticalMaxHeight()).toBe(20);
  });

  test('flight time matches t = 2·v0·sin(θ)/g from ground level', () => {
    const projectile = new Projectile(0, 10, 90);
    fly(projectile);
    expect(projectile.getTime()).toBeCloseTo((2 * 10) / Projectile.GRAVITY, 3);
  });

  test('update returns false once finished', () => {
    const projectile = new Projectile(0, 0, 0);
    expect(projectile.update(0.1)).toBe(false);
    expect(projectile.update(0.1)).toBe(false);
    expect(Number.isNaN(projectile.getRange())).toBe(false);
  });
});
