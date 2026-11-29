# Trapezoidal Rule

Numerical integration with the trapezoidal rule, visualised on an HTML canvas.

**Subject:** Interactive Application Programming  
**University:** University of La Laguna  
**Author:** Adrián Castro Rodríguez  
**Academic year:** 2025 – 2026

[Live app](https://adriancr05.github.io/MVC_Projects_in_TypeScript/trapezoidal-rule/) ·
[UML diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/trapezoidal-rule/diagram.html) ·
[Documentation](https://adriancr05.github.io/MVC_Projects_in_TypeScript/trapezoidal-rule/docs/)

---

## Description

Single-page application that approximates the definite integral of a user-supplied function with the
[trapezoidal rule](https://en.wikipedia.org/wiki/Trapezoidal_rule). The interval [a, b] is split into
n sub-intervals of width h = (b − a) / n and the area under the curve is approximated by the sum of the
n trapezoids:

```
∫ₐᵇ f(x) dx ≈ (h / 2) · [f(x₀) + 2·f(x₁) + … + 2·f(xₙ₋₁) + f(xₙ)]
```

The approximation is exact for linear functions and improves as n grows.

The application shows:

- A form with the expression `f(x)` (parsed with [mathjs](https://mathjs.org/)), the bounds **From (a)**
  and **To (b)** and the number of **Steps (n)** (1–10 000). **Update** (or Enter in any field)
  recomputes the integral.
- A canvas with the axes, the function curve and every trapezoid, scaled to fit the interval.
- The sum of all trapezoid areas with 7 decimals.
- A clear error message for empty or invalid expressions, non-numeric bounds or steps, and functions
  that are not finite at one of the trapezoid corners (e.g. `1/x` with a = 0).

## Architecture

The application follows the **Model-View-Controller** pattern. After every Update the controller asks
the model to compute and hands an immutable `IntegralState` snapshot to the view.

| Layer | Class | Responsibility |
|-------|-------|----------------|
| Model | `IntegralModel` | Evaluates the expression and computes the trapezoids and their sum. |
| Model | `IntegralState` | Snapshot plus the `TrapezoidData`, `CurvePoint` and `IntegralInput` types. |
| View | `IntegralView` | Builds the layout and distributes the state to the sub-renderers. |
| View | `ControlsRenderer` | Input form, Update button and error message. |
| View | `CanvasRenderer` | Draws the axes, the curve and the trapezoids. |
| View | `ResultRenderer` | Shows the approximated integral. |
| Controller | `IntegralController` | Reads the form, asks the model to compute and triggers renders. |

### Design patterns

| Pattern | Where |
|---------|-------|
| **MVC** | `IntegralModel` / `IntegralView` / `IntegralController`. |
| **Composite** | `IntegralView` delegates to `ControlsRenderer`, `CanvasRenderer` and `ResultRenderer`. |
| **Observer (callbacks)** | The view exposes `setOnUpdate`; the controller registers its handler. |

## Project Structure

```
5 - Trapezoidal Rule
├── index.html                    # Application page
├── diagram.html                  # UML class diagram (Mermaid)
├── src
│   ├── main.ts                   # Entry point
│   ├── controller
│   │   └── IntegralController.ts
│   ├── model
│   │   ├── IntegralModel.ts
│   │   └── IntegralState.ts
│   ├── view
│   │   ├── CanvasRenderer.ts
│   │   ├── ControlsRenderer.ts
│   │   ├── IntegralView.ts
│   │   └── ResultRenderer.ts
│   ├── styles
│   │   ├── theme.css             # Shared theme (identical in every app)
│   │   ├── docs.css              # TypeDoc theme (identical in every app)
│   │   └── trapezoidal-rule.css
│   └── __tests__                 # Jest unit tests
├── eslint.config.mjs
├── jest.config.cjs
├── package.json
├── tsconfig.json                 # TypeScript config (Vite build)
├── tsconfig.test.json            # TypeScript config (Jest)
├── typedoc.json
└── vite.config.ts
```

## Getting Started

Requires Node.js 20 or newer.

```bash
npm install
npm start          # Dev server → http://localhost:5173/MVC_Projects_in_TypeScript/trapezoidal-rule/
```

| Script | Description |
|--------|-------------|
| `npm start` | Vite development server. |
| `npm run build` | Type-check and production build into `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm test` | Jest unit tests. |
| `npm run lint` | ESLint with Google-style TypeScript rules. |
| `npm run docs` | TypeDoc documentation into `public/docs/` (copied into `dist/docs/` by the build). |

The Home button points to the collection index, which only exists in the full site: run
`npm run build && npm run preview` from the repository root to browse every app together.

## References

- [Trapezoidal rule — Wikipedia](https://en.wikipedia.org/wiki/Trapezoidal_rule)
- [Trapezoidal rule calculator — academo.org](https://academo.org/demos/trapezoidal-rule-calculator/)
- [mathjs](https://mathjs.org/)
- [Canvas API — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)
- [TypeDoc](https://typedoc.org/) · [Vite](https://vitejs.dev/) · [Jest](https://jestjs.io/) · [ESLint](https://eslint.org/)
