# Hangman

Classic word-guessing game where the secret word is the name of a country.

**Subject:** Interactive Application Programming  
**University:** University of La Laguna  
**Author:** Adrián Castro Rodríguez  
**Academic year:** 2025 – 2026

[Live app](https://adriancr05.github.io/MVC_Projects_in_TypeScript/hangman/) ·
[UML diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/hangman/diagram.html) ·
[Documentation](https://adriancr05.github.io/MVC_Projects_in_TypeScript/hangman/docs/)

---

## Description

Single-page application implementing [Hangman](https://en.wikipedia.org/wiki/Hangman_(game)).
A country name (in English) is chosen at random from a list of 112 countries and shown as one empty
slot per letter. The player guesses letters by clicking the on-screen keyboard or typing on the
physical keyboard:

- A correct letter is revealed in every position where it appears and its key turns green.
- A wrong letter turns its key red and adds one part to the hanged man on the canvas
  (head, body, two arms, two legs).
- The player **wins** by revealing the whole word and **loses** after **6** wrong guesses; on a loss
  the figure turns red and the missing letters are shown in red.
- **New game** picks a new country and resets the board.

## Architecture

The application follows the **Model-View-Controller** pattern. After every action the controller asks
the model for an immutable `HangmanState` snapshot and hands it to the view.

| Layer | Class | Responsibility |
|-------|-------|----------------|
| Model | `HangmanModel` | Chooses the secret word, applies the rules and tracks guesses. |
| Model | `HangmanState` | Snapshot plus the `GuessResult` and `GameStatus` types. |
| View | `HangmanView` | Builds the layout, the counter, the message and the New game button. |
| View | `GallowsRenderer` | Draws the gallows and the hanged man on a canvas. |
| View | `WordRenderer` | Shows one slot per letter of the word. |
| View | `KeyboardRenderer` | Letter buttons and physical keyboard input. |
| Controller | `HangmanController` | Wires guesses and new games to the model and triggers renders. |

### Design patterns

| Pattern | Where |
|---------|-------|
| **MVC** | `HangmanModel` / `HangmanView` / `HangmanController`. |
| **Composite** | `HangmanView` delegates to `GallowsRenderer`, `WordRenderer` and `KeyboardRenderer`. |
| **Observer (callbacks)** | The view exposes `setOnGuess` and `setOnNewGame`; the controller registers its handlers. |
| **Dependency injection** | `HangmanModel` receives the word list and the random generator, which makes it testable. |

## Project Structure

```
3 - Hangman
├── index.html                    # Application page
├── diagram.html                  # UML class diagram (Mermaid)
├── src
│   ├── main.ts                   # Entry point
│   ├── controller
│   │   └── HangmanController.ts
│   ├── model
│   │   ├── HangmanModel.ts
│   │   └── HangmanState.ts
│   ├── view
│   │   ├── GallowsRenderer.ts
│   │   ├── HangmanView.ts
│   │   ├── KeyboardRenderer.ts
│   │   └── WordRenderer.ts
│   ├── styles
│   │   ├── theme.css             # Shared theme (identical in every app)
│   │   ├── docs.css              # TypeDoc theme (identical in every app)
│   │   └── hangman.css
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
npm start          # Dev server → http://localhost:5173/MVC_Projects_in_TypeScript/hangman/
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

- [Hangman (game) — Wikipedia](https://en.wikipedia.org/wiki/Hangman_(game))
- [Canvas API — MDN](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [KeyboardEvent — MDN](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent)
- [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)
- [TypeDoc](https://typedoc.org/) · [Vite](https://vitejs.dev/) · [Jest](https://jestjs.io/) · [ESLint](https://eslint.org/)
