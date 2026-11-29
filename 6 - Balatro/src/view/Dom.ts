/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since May 5 2026
 * @desc Dom — tiny helper shared by the Balatro sub-renderers to build elements.
 */

/**
 * Creates an element with a class name and, optionally, its text.
 * @param tag - Tag name, e.g. `"div"`.
 * @param className - Space-separated CSS classes.
 * @param text - Optional text content.
 * @returns The new element.
 */
export function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}
