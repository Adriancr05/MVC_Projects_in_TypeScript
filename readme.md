# MVC Projects in TypeScript

A collection of six interactive web applications written in vanilla **TypeScript** following the
**Model-View-Controller** pattern, rendered with the Canvas 2D API and the DOM, and published together
on GitHub Pages.

**Live site:** https://adriancr05.github.io/MVC_Projects_in_TypeScript/

**Author:** Adrián Castro Rodríguez · Interactive Application Programming · University of La Laguna · 2025 – 2026

---

## Projects

| # | Project | Description | Links |
|---|---------|-------------|-------|
| 1 | [Function Rendering](1%20-%20Function%20Rendering) | Plots mathematical functions typed by the user (parsed with mathjs). | [App](https://adriancr05.github.io/MVC_Projects_in_TypeScript/function-rendering/) · [Diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/function-rendering/diagram.html) · [Docs](https://adriancr05.github.io/MVC_Projects_in_TypeScript/function-rendering/docs/) |
| 2 | [Projectile](2%20-%20Projectile) | Animated ideal projectile motion with configurable height, speed and angle. | [App](https://adriancr05.github.io/MVC_Projects_in_TypeScript/projectile/) · [Diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/projectile/diagram.html) · [Docs](https://adriancr05.github.io/MVC_Projects_in_TypeScript/projectile/docs/) |
| 3 | [Hangman](3%20-%20Hangman) | Word-guessing game with country names. | [App](https://adriancr05.github.io/MVC_Projects_in_TypeScript/hangman/) · [Diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/hangman/diagram.html) · [Docs](https://adriancr05.github.io/MVC_Projects_in_TypeScript/hangman/docs/) |
| 4 | [Lissajous Curve](4%20-%20Lissajous%20Curve) | Animated Lissajous curves with interactive parameters. | [App](https://adriancr05.github.io/MVC_Projects_in_TypeScript/lissajous-curve/) · [Diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/lissajous-curve/diagram.html) · [Docs](https://adriancr05.github.io/MVC_Projects_in_TypeScript/lissajous-curve/docs/) |
| 5 | [Trapezoidal Rule](5%20-%20Trapezoidal%20Rule) | Numerical integration with the trapezoidal rule, visualised. | [App](https://adriancr05.github.io/MVC_Projects_in_TypeScript/trapezoidal-rule/) · [Diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/trapezoidal-rule/diagram.html) · [Docs](https://adriancr05.github.io/MVC_Projects_in_TypeScript/trapezoidal-rule/docs/) |
| 6 | [Balatro](6%20-%20Balatro) | Simplified single-level version of the poker-based card game. | [App](https://adriancr05.github.io/MVC_Projects_in_TypeScript/balatro/) · [Diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/balatro/diagram.html) · [Docs](https://adriancr05.github.io/MVC_Projects_in_TypeScript/balatro/docs/) |

Each project has its own readme with a full description, its architecture and its scripts.

## Common structure

Every app is a standalone npm project with exactly the same layout, tooling and look:

```
<n> - <Name>
├── index.html            # Application page — header with Home · Diagram · Documentation
├── diagram.html          # UML class diagram (Mermaid) — header with Back
├── public/               # Static assets; TypeDoc writes public/docs/ here
├── src
│   ├── main.ts           # Entry point: creates the controller
│   ├── controller/       # <App>Controller — wires the model and the view
│   ├── model/            # <App>Model, domain classes and <App>State (immutable snapshot)
│   ├── view/             # <App>View and its sub-renderers
│   ├── styles
│   │   ├── theme.css     # Shared theme (identical in every app)
│   │   ├── docs.css      # Shared TypeDoc theme (identical in every app)
│   │   └── <slug>.css    # App-specific styles
│   └── __tests__/        # Jest unit tests of the model
├── eslint.config.mjs     # ESLint (typescript-eslint, Google style)
├── jest.config.cjs       # Jest (ts-jest)
├── package.json
├── readme.md             # Also the landing page of the app's documentation
├── tsconfig.json         # TypeScript config (Vite build)
├── tsconfig.test.json    # TypeScript config (Jest)
├── typedoc.json          # TypeDoc — Home → app page, GitHub → app folder
└── vite.config.ts        # Vite — base path /MVC_Projects_in_TypeScript/<slug>/
```

All apps share the same MVC flow: the **view** builds the DOM inside `#app` and exposes callback
setters; the **controller** registers handlers, updates the **model** and passes the model's immutable
state snapshot back to the view with `view.update(model.getState())`. The view never reads the model.

The shared theme uses a dark background (`#111`), a green accent (`#90fb86`) and the *Courier New*
font; the generated documentation uses the same palette.

## Repository layout

```
.
├── .github/workflows/deploy.yml   # Builds every app and deploys the site to GitHub Pages
├── 1 - Function Rendering/
├── 2 - Projectile/
├── 3 - Hangman/
├── 4 - Lissajous Curve/
├── 5 - Trapezoidal Rule/
├── 6 - Balatro/
├── scripts
│   ├── build-site.mjs             # Lint → test → docs → build every app, assemble ./_site
│   └── serve-site.mjs             # Serve ./_site locally under the GitHub Pages base path
├── index.html                     # Collection index (one entry per project)
├── index.css
├── package.json                   # Root scripts (no dependencies)
├── .gitignore
└── readme.md
```

## Getting started

Requires **Node.js 20** or newer.

Work on a single app:

```bash
cd "1 - Function Rendering"
npm install
npm start               # http://localhost:5173/MVC_Projects_in_TypeScript/function-rendering/
npm test                # unit tests
npm run lint            # ESLint
npm run docs            # TypeDoc → public/docs/
```

Build and browse the whole site, exactly as it is deployed:

```bash
npm run build           # installs (if needed), lints, tests, documents and builds every app into ./_site
npm run preview         # http://localhost:8080/MVC_Projects_in_TypeScript/
```

## Deployment

The [deploy workflow](.github/workflows/deploy.yml) runs on every push to `main` (and manually from
the *Actions* tab). It runs `npm run build:ci` — a clean `npm ci` per app followed by lint, tests,
TypeDoc and the Vite build — and publishes `./_site` to GitHub Pages:

| Path | Content |
|------|---------|
| `/MVC_Projects_in_TypeScript/` | Collection index |
| `/MVC_Projects_in_TypeScript/<slug>/` | App page |
| `/MVC_Projects_in_TypeScript/<slug>/diagram.html` | UML class diagram |
| `/MVC_Projects_in_TypeScript/<slug>/docs/` | TypeDoc documentation |

To enable it, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
Generated folders (`dist/`, `public/docs/`, `_site/`) are not committed.

## Tech stack

[TypeScript](https://www.typescriptlang.org/) · [Vite](https://vitejs.dev/) ·
[Jest](https://jestjs.io/) + [ts-jest](https://kulshekhar.github.io/ts-jest/) ·
[ESLint](https://eslint.org/) + [typescript-eslint](https://typescript-eslint.io/) ·
[TypeDoc](https://typedoc.org/) · [Mermaid](https://mermaid.js.org/) ·
[mathjs](https://mathjs.org/) · [GitHub Actions](https://docs.github.com/actions) /
[GitHub Pages](https://pages.github.com/)

Code style follows the [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html).
