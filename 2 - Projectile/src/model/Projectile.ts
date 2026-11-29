/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 14 2026
 * @desc Projectile — kinematic state of a single projectile under uniform gravity.
 */

/** A point or vector in metres. */
export interface Point2D {
  x: number;
  y: number;
}

/** A projectile launched from (0, h₀) following ideal projectile motion (no air resistance). */
export class Projectile {
  /** Gravitational acceleration in m/s². */
  static readonly GRAVITY = 9.81;

  private readonly path: Point2D[] = [];
  private readonly velocity: Point2D;
  private time = 0;
  private position: Point2D;
  private maxHeight: number;
  private finished = false;

  /**
   * Creates a projectile at the launch point.
   * @param initialHeight - Launch height h₀ in metres (h₀ ≥ 0).
   * @param initialSpeed - Launch speed v₀ in m/s (v₀ ≥ 0).
   * @param angleDegrees - Launch angle in degrees above the horizontal (−90 to 90).
   */
  constructor(
    private readonly initialHeight: number,
    initialSpeed: number,
    angleDegrees: number,
  ) {
    const radians = (angleDegrees * Math.PI) / 180;
    this.velocity = { x: initialSpeed * Math.cos(radians), y: initialSpeed * Math.sin(radians) };
    this.position = { x: 0, y: initialHeight };
    this.maxHeight = initialHeight;
    this.path.push({ ...this.position });
  }

  /** @returns The current position in metres. */
  getPosition(): Point2D { return { ...this.position }; }

  /** @returns The elapsed flight time in seconds. */
  getTime(): number { return this.time; }

  /** @returns The horizontal distance travelled in metres. */
  getRange(): number { return this.position.x; }

  /** @returns The maximum height reached so far in metres. */
  getMaxHeight(): number { return this.maxHeight; }

  /** @returns Whether the projectile has hit the ground. */
  isFinished(): boolean { return this.finished; }

  /** @returns Every position visited so far, in metres. */
  getPath(): readonly Point2D[] { return this.path; }

  /**
   * Computes the horizontal distance at which the projectile will land.
   * @returns Theoretical range in metres.
   */
  getTheoreticalRange(): number {
    const { x: vx, y: vy } = this.velocity;
    const g = Projectile.GRAVITY;
    return (vx / g) * (vy + Math.sqrt(vy * vy + 2 * g * this.initialHeight));
  }

  /**
   * Computes the highest point of the trajectory.
   * @returns Theoretical maximum height in metres.
   */
  getTheoreticalMaxHeight(): number {
    const vy = Math.max(0, this.velocity.y);
    return this.initialHeight + (vy * vy) / (2 * Projectile.GRAVITY);
  }

  /**
   * Advances the simulation. When the projectile crosses the ground the exact
   * landing point is interpolated between the last two positions.
   * @param deltaSec - Elapsed time in seconds.
   * @returns `true` while the projectile is still in the air.
   */
  update(deltaSec: number): boolean {
    if (this.finished) return false;
    const previousTime = this.time;
    this.time += deltaSec;
    const newY = this.heightAt(this.time);
    if (newY <= 0) {
      const previousY = this.heightAt(previousTime);
      const fraction = previousY - newY === 0 ? 0 : previousY / (previousY - newY);
      this.time = previousTime + fraction * deltaSec;
      this.position = { x: this.velocity.x * this.time, y: 0 };
      this.path.push({ ...this.position });
      this.finished = true;
      return false;
    }
    this.position = { x: this.velocity.x * this.time, y: newY };
    this.maxHeight = Math.max(this.maxHeight, newY);
    this.path.push({ ...this.position });
    return true;
  }

  /**
   * Height of the projectile at a given time: y(t) = h₀ + v₀ᵧ·t − ½·g·t².
   * @param time - Time in seconds since the launch.
   * @returns Height in metres.
   */
  private heightAt(time: number): number {
    return this.initialHeight + this.velocity.y * time - 0.5 * Projectile.GRAVITY * time * time;
  }
}
