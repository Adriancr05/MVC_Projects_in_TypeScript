# Projectile

Animated simulation of ideal projectile motion with configurable launch height, speed and angle.

**Subject:** Interactive Application Programming  
**University:** University of La Laguna  
**Author:** Adrián Castro Rodríguez  
**Academic year:** 2025 – 2026

[Live app](https://adriancr05.github.io/MVC_Projects_in_TypeScript/projectile/) ·
[UML diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/projectile/diagram.html) ·
[Documentation](https://adriancr05.github.io/MVC_Projects_in_TypeScript/projectile/docs/)

---

## Description

Single-page application that animates the parabolic trajectory of a projectile with the Canvas 2D API
and `requestAnimationFrame`. The physics is ideal projectile motion: uniform gravity (g = 9.81 m/s²) and
no air resistance.

```
x(t) = v₀·cos(θ)·t
y(t) = h₀ + v₀·sin(θ)·t − ½·g·t²
```

The application shows:

- A main canvas with axes in metres, a grid and the animated projectile.
- An arrow (the "cannon") at the launch point, pointing in the launch direction.
- An information strip with flight time, range and maximum height once the projectile lands.
- A control panel with the initial height (0–500 m), initial speed (0–500 m/s) and angle (−90° to 90°),
  a **Draw trajectory** checkbox and the **Launch** button (disabled while a projectile is in the air).

Every launch gets its own colour and its trajectory stays on the canvas, so several launches can be
compared. The drawing scale is chosen automatically from the first launch so that it fits the canvas,
and then kept for later launches. The landing point is interpolated between the last two animation
steps, so the reported range matches the theoretical one.

## Architecture

The application follows the **Model-View-Controller** pattern. The controller runs the animation loop,
advances the model and passes an immutable `ProjectileState` snapshot to the view.

| Layer | Class | Responsibility |
|-------|-------|----------------|
| Model | `ProjectileModel` | Stores every launch, the current projectile and the drawing scale. |
| Model | `Projectile` | Kinematics of one projectile (position, path, range, maximum height). |
| Model | `ProjectileState` | Snapshot and launch data types (`LaunchParams`, `LaunchSummary`, …). |
| View | `ProjectileView` | Builds the layout, sizes the canvases and draws the scene. |
| View | `AxesRenderer` | Grid, axes, tick marks and axis labels. |
| View | `CannonRenderer` | Launch arrow. |
| View | `TrajectoryRenderer` | Dashed trajectories and the projectile ball. |
| View | `SummaryRenderer` | Information canvas with time, range and maximum height. |
| View | `ControlsRenderer` | Inputs, checkbox and Launch button. |
| View | `CoordinateMapper` | Shared margins and metres → pixels conversion. |
| Controller | `ProjectileController` | Handles launches and runs the `requestAnimationFrame` loop. |

### Design patterns

| Pattern | Where |
|---------|-------|
| **MVC** | `ProjectileModel` / `ProjectileView` / `ProjectileController`. |
| **Composite** | `ProjectileView` delegates to five sub-renderers. |
| **Observer (callbacks)** | The view exposes `setOnLaunch`; the controller registers its handler. |
| **Game loop** | `ProjectileController.animationLoop` advances the model by the real elapsed time each frame. |

## Project Structure

```
2 - Projectile
├── index.html                    # Application page
├── diagram.html                  # UML class diagram (Mermaid)
├── src
│   ├── main.ts                   # Entry point
│   ├── controller
│   │   └── ProjectileController.ts
│   ├── model
│   │   ├── Projectile.ts
│   │   ├── ProjectileModel.ts
│   │   └── ProjectileState.ts
│   ├── view
│   │   ├── AxesRenderer.ts
│   │   ├── CannonRenderer.ts
│   │   ├── ControlsRenderer.ts
│   │   ├── CoordinateMapper.ts
│   │   ├── ProjectileView.ts
│   │   ├── SummaryRenderer.ts
│   │   └── TrajectoryRenderer.ts
│   ├── styles
│   │   ├── theme.css             # Shared theme (identical in every app)
│   │   ├── docs.css              # TypeDoc theme (identical in every app)
│   │   └── projectile.css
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
npm start          # Dev server → http://localhost:5173/MVC_Projects_in_TypeScript/projectile/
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

- [Projectile motion — Wikipedia](https://en.wikipedia.org/wiki/Projectile_motion)
- [Animated Projectile Motion — Wolfram Demonstrations](https://demonstrations.wolfram.com/AnimatedProjectileMotion/)
- [JavaScript animations — javascript.info](https://javascript.info/js-animation)
- [Basic animations — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Basic_animations)
- [Anatomy of a video game — MDN](https://developer.mozilla.org/en-US/docs/Games/Anatomy)
- [requestAnimationFrame — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
- [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)
- [TypeDoc](https://typedoc.org/) · [Vite](https://vitejs.dev/) · [Jest](https://jestjs.io/) · [ESLint](https://eslint.org/)
