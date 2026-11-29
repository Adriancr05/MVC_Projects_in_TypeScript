# Function Rendering

Plots mathematical functions on an HTML `<canvas>` from expressions typed by the user.

**Subject:** Interactive Application Programming  
**University:** University of La Laguna  
**Author:** Adrián Castro Rodríguez  
**Academic year:** 2025 – 2026

[Live app](https://adriancr05.github.io/MVC_Projects_in_TypeScript/function-rendering/) ·
[UML diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/function-rendering/diagram.html) ·
[Documentation](https://adriancr05.github.io/MVC_Projects_in_TypeScript/function-rendering/docs/)

---

## Description

Single-page application that renders the graph of a function of one variable with the Canvas 2D API.
It starts by plotting `sin(x)`; the user can type any other expression and press **Draw** (or Enter).
Expressions are parsed at runtime by [mathjs](https://mathjs.org/).

The plot shows:

- A Cartesian grid with both axes, tick marks and numeric labels in the window x ∈ [−10, 10], y ∈ [−5, 5].
- The curve, sampled at 1 000 intervals. Where the function is undefined (e.g. `sqrt(x)` for x < 0 or
  `log(x)` at 0) the pen is lifted, so discontinuities are not joined.
- A legend with the formula `f(x) = …`.
- An error message under the input when the expression is invalid (the previous curve is kept).

Example expressions: `sin(x)`, `x^2 - 3`, `exp(-x^2)`, `sqrt(x)`, `1 / x`, `abs(sin(x)) * 3`.

## Architecture

The application follows the **Model-View-Controller** pattern. The controller asks the model for an
immutable `FunctionState` snapshot and hands it to the view, which never touches the model.

| Layer | Class | Responsibility |
|-------|-------|----------------|
| Model | `FunctionModel` | Holds the current function and the viewport; samples the curve. |
| Model | `MathFunction` | Interface of every plottable function. |
| Model | `HardcodedFunction` | Function whose formula is fixed in the code (the default `sin(x)`). |
| Model | `UserFunction` | Function compiled with mathjs from a user expression. |
| Model | `Viewport` | Visible window of the plane and world ↔ canvas coordinate mapping. |
| Model | `FunctionState` | Snapshot passed from the model to the view. |
| View | `FunctionView` | Builds the layout, keeps the canvas sized to the screen and redraws. |
| View | `AxisRenderer` | Draws the grid, axes, ticks and labels. |
| View | `CurveRenderer` | Draws the curve and the legend. |
| View | `InputRenderer` | Expression input, Draw button and error message. |
| Controller | `FunctionController` | Wires the view callbacks to the model and triggers renders. |

### Design patterns

| Pattern | Where |
|---------|-------|
| **MVC** | `FunctionModel` / `FunctionView` / `FunctionController`. |
| **Strategy** | `HardcodedFunction` and `UserFunction` are interchangeable implementations of `MathFunction`. |
| **Composite** | `FunctionView` delegates to `AxisRenderer`, `CurveRenderer` and `InputRenderer`. |
| **Observer (callbacks)** | The view exposes `setOnSubmit`; the controller registers its handler. |

## Project Structure

```
1 - Function Rendering
├── index.html                    # Application page
├── diagram.html                  # UML class diagram (Mermaid)
├── src
│   ├── main.ts                   # Entry point
│   ├── controller
│   │   └── FunctionController.ts
│   ├── model
│   │   ├── FunctionModel.ts
│   │   ├── FunctionState.ts
│   │   ├── HardcodedFunction.ts
│   │   ├── MathFunction.ts
│   │   ├── UserFunction.ts
│   │   └── Viewport.ts
│   ├── view
│   │   ├── AxisRenderer.ts
│   │   ├── CurveRenderer.ts
│   │   ├── FunctionView.ts
│   │   └── InputRenderer.ts
│   ├── styles
│   │   ├── theme.css             # Shared theme (identical in every app)
│   │   ├── docs.css              # TypeDoc theme (identical in every app)
│   │   └── function-rendering.css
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
npm start          # Dev server → http://localhost:5173/MVC_Projects_in_TypeScript/function-rendering/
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

- [Canvas API — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [mathjs expression parser](https://mathjs.org/docs/expressions/parsing.html)
- [GeoGebra reference app](https://www.geogebra.org/m/BTC45Jzp)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)
- [TypeDoc](https://typedoc.org/) · [Vite](https://vitejs.dev/) · [Jest](https://jestjs.io/) · [ESLint](https://eslint.org/)
