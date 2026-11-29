/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 12 2026
 * @desc IntegralController — wires the IntegralModel and the IntegralView.
 */

import { IntegralView } from '../view/IntegralView.js';
import { IntegralModel } from '../model/IntegralModel.js';

/** Controller of the Trapezoidal Rule application. */
export class IntegralController {
  private readonly model: IntegralModel = new IntegralModel();
  private readonly view: IntegralView = new IntegralView();

  /** Wires the view callbacks and performs the initial computation. */
  constructor() {
    this.view.setOnUpdate(() => this.handleUpdate());
    this.handleUpdate();
  }

  /** Passes the current model state to the view. */
  private render(): void {
    this.view.update(this.model.getState());
  }

  /** Reads the form, recomputes the integral and renders the result. */
  private handleUpdate(): void {
    const { expression, from, to, steps } = this.view.getValues();
    this.model.compute(expression, from, to, steps);
    this.render();
  }
}
