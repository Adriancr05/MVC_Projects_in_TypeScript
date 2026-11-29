/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc ScorePreviewRenderer — live score preview of the selected cards.
 */

import { createElement } from './Dom.js';
import { BalatroState } from '../model/BalatroState.js';
import { HandEvaluator } from '../model/HandEvaluator.js';

/** View sub-renderer for the live score preview. */
export class ScorePreviewRenderer {
  /** Root element of the panel. */
  readonly element: HTMLElement;
  private readonly handType: HTMLSpanElement;
  private readonly chips: HTMLSpanElement;
  private readonly multiplier: HTMLSpanElement;
  private readonly total: HTMLSpanElement;

  /** Builds the preview panel: hand type, then chips × multiplier = total. */
  constructor() {
    this.element = createElement('section', 'panel');
    this.handType = createElement('span', 'tag tag--accent', '—');
    this.chips = createElement('span', 'tag tag--info', '0');
    this.chips.title = 'Chips (base + cards)';
    this.multiplier = createElement('span', 'tag tag--error', '0');
    this.multiplier.title = 'Multiplier';
    this.total = createElement('span', 'tag tag--accent preview__total', '0');
    this.total.title = 'Total chips this play';

    const formula = createElement('div', 'preview__formula');
    formula.append(this.chips, createElement('span', 'status', '×'), this.multiplier,
      createElement('span', 'status', '='), this.total);
    const row = createElement('div', 'row');
    row.append(this.handType, formula);
    this.element.append(createElement('p', 'heading', 'Score preview'), row);
  }

  /**
   * Recomputes the preview for the current selection.
   * @param state - Current game state.
   */
  update(state: BalatroState): void {
    const selected = [...state.selectedIndices].sort((a, b) => a - b).map((index) => state.hand[index]);
    const preview = state.currentPreview;
    if (selected.length === 0 || !preview) {
      this.handType.textContent = '—';
      this.chips.textContent = '0';
      this.multiplier.textContent = '0';
      this.total.textContent = '0';
      return;
    }
    const cardChips = selected.reduce((sum, card) => sum + card.getChipValue(), 0);
    this.handType.textContent = preview.type;
    this.chips.textContent = (preview.baseChips + cardChips).toString();
    this.multiplier.textContent = preview.multiplier.toString();
    this.total.textContent = HandEvaluator.calculateScore(preview, selected).toString();
  }
}
