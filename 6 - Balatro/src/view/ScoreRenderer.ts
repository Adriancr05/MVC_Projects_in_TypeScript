/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc ScoreRenderer — blind objective and accumulated score with a progress bar.
 */

import { createElement } from './Dom.js';
import { BalatroState } from '../model/BalatroState.js';

/** View sub-renderer for the score objective. */
export class ScoreRenderer {
  /** Root element of the panel. */
  readonly element: HTMLElement;
  private readonly currentScore: HTMLSpanElement;
  private readonly targetScore: HTMLSpanElement;
  private readonly progressBar: HTMLDivElement;

  /** Builds the score panel. */
  constructor() {
    this.element = createElement('section', 'panel');
    const top = createElement('div', 'row');
    top.append(createElement('p', 'heading', 'Score required'), createElement('span', 'tag tag--warning', 'Small Blind'));

    const scoreRow = createElement('div', 'score');
    this.currentScore = createElement('span', 'score__current', '0');
    this.targetScore = createElement('span', 'score__target');
    scoreRow.append(this.currentScore, createElement('span', 'score__target', '/'), this.targetScore);

    const progress = createElement('div', 'progress');
    this.progressBar = createElement('div', 'progress__bar');
    progress.appendChild(this.progressBar);

    this.element.append(top, scoreRow, progress);
  }

  /**
   * Refreshes the score and the progress bar.
   * @param state - Current game state.
   */
  update(state: BalatroState): void {
    this.currentScore.textContent = state.score.toString();
    this.targetScore.textContent = state.target.toString();
    const percentage = Math.min(100, Math.round((state.score / state.target) * 100));
    this.progressBar.style.width = `${percentage}%`;
    this.progressBar.classList.toggle('progress__bar--done', state.score >= state.target);
  }
}
