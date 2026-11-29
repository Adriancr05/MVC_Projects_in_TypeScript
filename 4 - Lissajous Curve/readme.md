# Lissajous Curve

Animated Lissajous curves with interactive amplitude, frequency and phase controls.

**Subject:** Interactive Application Programming  
**University:** University of La Laguna  
**Author:** Adrián Castro Rodríguez  
**Academic year:** 2025 – 2026

[Live app](https://adriancr05.github.io/MVC_Projects_in_TypeScript/lissajous-curve/) ·
[UML diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/lissajous-curve/diagram.html) ·
[Documentation](https://adriancr05.github.io/MVC_Projects_in_TypeScript/lissajous-curve/docs/)

---

## Description

Single-page application that draws [Lissajous curves](https://en.wikipedia.org/wiki/Lissajous_curve)
with the Canvas 2D API. A Lissajous curve is the path of a point moving with two perpendicular simple
harmonic oscillations:

```
x(t) = A · sin(a·t + φ·π)
y(t) = B · sin(b·t)        t ∈ [0, 2π]
```

The shape depends on the frequency ratio `a / b` and the phase shift `φ`: with `a = b` and `φ = 0.5`
the curve is an ellipse (a circle if `A = B`), and with integer frequencies the curve is always closed.

The application shows:

- A canvas with a fine grid (every 10 px, stronger every 100 px) and the curve centred on it.
- A control panel with a slider and a number input, kept in sync, for each parameter:
  `A` and `B` (1–400 px), `a` and `b` (1–40) and `φ` (0–2, in multiples of π radians).
- An **Animate** checkbox. While it is on, the phase advances continuously (0.05 π rad/s), which makes
  the curve rotate, and the `φ` controls show the current phase. Turning it off freezes the curve at
  the current phase.

## Architecture

The application follows the **Model-View-Controller** pattern. The controller runs the animation loop,
advances the model and passes an immutable `LissajousState` snapshot to the view.

| Layer | Class | Responsibility |
|-------|-------|----------------|
| Model | `LissajousModel` | Curve parameters, phase animation and curve sampling (2 000 intervals). |
| Model | `LissajousState` | Snapshot plus the `CurveParams` and `Point2D` types. |
| View | `LissajousView` | Builds the layout and keeps the canvas sized to the screen. |
| View | `CurveRenderer` | Draws the grid and the curve. |
| View | `ControlsRenderer` | Sliders, number inputs and the Animate checkbox. |
| Controller | `LissajousController` | Wires the controls to the model and runs the `requestAnimationFrame` loop. |

### Design patterns

| Pattern | Where |
|---------|-------|
| **MVC** | `LissajousModel` / `LissajousView` / `LissajousController`. |
| **Composite** | `LissajousView` delegates to `CurveRenderer` and `ControlsRenderer`. |
| **Observer (callbacks)** | The view exposes `setOnParamChange` and `setOnAnimateChange`; the controller registers its handlers. |
| **Game loop** | `LissajousController.animationLoop` advances the phase by the real elapsed time each frame. |

## Project Structure

```
4 - Lissajous Curve
├── index.html                    # Application page
├── diagram.html                  # UML class diagram (Mermaid)
├── src
│   ├── main.ts                   # Entry point
│   ├── controller
│   │   └── LissajousController.ts
│   ├── model
│   │   ├── LissajousModel.ts
│   │   └── LissajousState.ts
│   ├── view
│   │   ├── ControlsRenderer.ts
│   │   ├── CurveRenderer.ts
│   │   └── LissajousView.ts
│   ├── styles
│   │   ├── theme.css             # Shared theme (identical in every app)
│   │   ├── docs.css              # TypeDoc theme (identical in every app)
│   │   └── lissajous-curve.css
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
npm start          # Dev server → http://localhost:5173/MVC_Projects_in_TypeScript/lissajous-curve/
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

- [Lissajous curve — Wikipedia](https://en.wikipedia.org/wiki/Lissajous_curve)
- [Interactive Lissajous curves — academo.org](https://academo.org/demos/lissajous-curves/)
- [Understanding the MVC pattern with TypeScript](https://medium.com/@alessandro.traversi/understanding-the-mvc-pattern-with-typescript-an-in-depth-analysis-5a5d6f2d61a4)
- [Basic animations — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Basic_animations)
- [requestAnimationFrame — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
- [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)
- [TypeDoc](https://typedoc.org/) · [Vite](https://vitejs.dev/) · [Jest](https://jestjs.io/) · [ESLint](https://eslint.org/)
