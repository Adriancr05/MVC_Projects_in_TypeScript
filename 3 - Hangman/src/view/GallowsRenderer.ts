/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 27 2026
 * @desc GallowsRenderer — draws the gallows and the hanged man on a canvas.
 */

/** View sub-renderer that draws the hangman figure one part per wrong guess. */
export class GallowsRenderer {
  private static readonly WIDTH = 300;
  private static readonly HEIGHT = 340;
  private static readonly GALLOWS_COLOR = '#8b949e';
  private static readonly FIGURE_COLOR = '#e6edf3';
  private static readonly LOST_COLOR = '#f85149';

  /** Canvas element of the drawing. */
  readonly element: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;

  /**
   * Creates the canvas at a resolution suited to the device pixel ratio.
   * @throws Error if the canvas has no 2D context.
   */
  constructor() {
    this.element = document.createElement('canvas');
    this.element.className = 'gallows';
    const dpr = window.devicePixelRatio || 1;
    this.element.width = GallowsRenderer.WIDTH * dpr;
    this.element.height = GallowsRenderer.HEIGHT * dpr;
    const context = this.element.getContext('2d');
    if (!context) throw new Error('Unable to obtain a 2D rendering context.');
    this.context = context;
    this.context.scale(dpr, dpr);
  }

  /**
   * Draws the gallows and as many body parts as wrong guesses.
   * @param wrongGuesses - Number of wrong guesses (0–6).
   * @param lost - Whether the game is lost (the figure turns red).
   */
  render(wrongGuesses: number, lost: boolean): void {
    const context = this.context;
    const width = GallowsRenderer.WIDTH;
    const height = GallowsRenderer.HEIGHT;
    context.clearRect(0, 0, width, height);
    context.lineWidth = 3;
    context.lineCap = 'round';

    context.strokeStyle = GallowsRenderer.GALLOWS_COLOR;
    context.beginPath();
    context.moveTo(20, height - 20);
    context.lineTo(width - 20, height - 20);
    context.moveTo(70, height - 20);
    context.lineTo(70, 20);
    context.lineTo(200, 20);
    context.lineTo(200, 60);
    context.stroke();

    context.strokeStyle = lost ? GallowsRenderer.LOST_COLOR : GallowsRenderer.FIGURE_COLOR;
    const parts: (() => void)[] = [
      () => context.arc(200, 80, 20, 0, Math.PI * 2),     // Head
      () => { context.moveTo(200, 100); context.lineTo(200, 190); }, // Body
      () => { context.moveTo(200, 120); context.lineTo(160, 155); }, // Left arm
      () => { context.moveTo(200, 120); context.lineTo(240, 155); }, // Right arm
      () => { context.moveTo(200, 190); context.lineTo(160, 240); }, // Left leg
      () => { context.moveTo(200, 190); context.lineTo(240, 240); }, // Right leg
    ];
    parts.slice(0, wrongGuesses).forEach((drawPart) => {
      context.beginPath();
      drawPart();
      context.stroke();
    });
  }
}
