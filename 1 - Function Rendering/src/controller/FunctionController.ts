/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc FunctionController — wires the FunctionModel and the FunctionView.
 */

import { FunctionView } from '../view/FunctionView.js';
import { FunctionModel } from '../model/FunctionModel.js';

/** Controller of the Function Rendering application. */
export class FunctionController {
  private readonly model: FunctionModel = new FunctionModel();
  private readonly view: FunctionView = new FunctionView();

  /** Wires the view callbacks and renders the default function. */
  constructor() {
    this.view.setOnSubmit((expression) => this.handleSubmit(expression));
    this.render();
  }

  /** Passes the current model state to the view. */
  private render(): void {
    this.view.update(this.model.getState());
  }

  /**
   * Handles a new expression typed by the user.
   * @param expression - Expression in terms of `x`.
   */
  private handleSubmit(expression: string): void {
    this.model.setExpression(expression);
    this.render();
  }
}
