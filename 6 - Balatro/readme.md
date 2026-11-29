# Balatro

Simplified single-level version of the poker-based card game [Balatro](https://en.wikipedia.org/wiki/Balatro).

**Subject:** Interactive Application Programming  
**University:** University of La Laguna  
**Author:** Adrián Castro Rodríguez  
**Academic year:** 2025 – 2026

[Live app](https://adriancr05.github.io/MVC_Projects_in_TypeScript/balatro/) ·
[UML diagram](https://adriancr05.github.io/MVC_Projects_in_TypeScript/balatro/diagram.html) ·
[Documentation](https://adriancr05.github.io/MVC_Projects_in_TypeScript/balatro/docs/)

---

## Description

Single-page application with one level of the game, the *Small Blind*: the player must reach
**300 chips** before running out of hands.

### Gameplay

- **8 cards** are dealt from a shuffled standard 52-card deck.
- The player selects up to **5 cards** by clicking them (selected cards rise and glow) and then:
  - **Play Hand** — the best poker hand among the selected cards is recognised and scored.
  - **Discard** — the selected cards are replaced with new ones from the deck.
- There are **3 hands** and **3 discards** per level. **Sort Hand** orders the cards by rank and
  **New Game** starts over with a new deck.
- The *Score preview* panel shows the hand type and the score of the current selection before playing.
- Reaching **300 chips** clears the level (**win**); running out of hands first means **game over**.

### Scoring

| Hand | Base chips | Multiplier |
|------|:----------:|:----------:|
| High Card | 5 | ×1 |
| Pair | 10 | ×2 |
| Two Pair | 20 | ×2 |
| Three of a Kind | 30 | ×3 |
| Straight | 30 | ×4 |
| Flush | 35 | ×4 |
| Full House | 40 | ×4 |
| Four of a Kind | 60 | ×7 |
| Straight Flush | 100 | ×8 |

**Score = (base chips + chip value of the played cards) × multiplier**

Card chip values: 2–10 → face value · J / Q / K → 10 · A → 11.
Straights and flushes need five cards; the Ace can be high or low (A-2-3-4-5).

## Architecture

The application follows the **Model-View-Controller** pattern. After every action the controller asks
the model for an immutable `BalatroState` snapshot and hands it to the view.

| Layer | Class | Responsibility |
|-------|-------|----------------|
| Model | `BalatroModel` | Game state: hand, selection, score, hands and discards left. |
| Model | `Card` | One playing card (suit, rank, chip value). |
| Model | `Deck` | Shuffled 52-card deck (Fisher–Yates). |
| Model | `HandEvaluator` | Recognises poker hands and computes scores. |
| Model | `BalatroState` | Snapshot passed from the model to the view. |
| View | `BalatroView` | Builds the layout and distributes the state to the sub-renderers. |
| View | `HeaderRenderer` | Statistics bar (level, money, round, cards left in the deck). |
| View | `JokersRenderer` | Jokers panel (empty in this version). |
| View | `ScoreRenderer` | Score required, current score and progress bar. |
| View | `HandRenderer` | Card images of the hand. |
| View | `ScorePreviewRenderer` | Live preview of the selected hand. |
| View | `ControlsRenderer` | Counters, action buttons and result message. |
| Controller | `BalatroController` | Wires the view callbacks to the model and triggers renders. |

### Design patterns

| Pattern | Where |
|---------|-------|
| **MVC** | `BalatroModel` / `BalatroView` / `BalatroController`. |
| **Composite** | `BalatroView` delegates to six sub-renderers. |
| **Observer (callbacks)** | The view exposes callback setters; the controller registers its handlers. |
| **Single Responsibility** | `Card`, `Deck` and `HandEvaluator` each model one concept of the game. |

## Project Structure

```
6 - Balatro
├── index.html                    # Application page
├── diagram.html                  # UML class diagram (Mermaid)
├── public
│   └── assets
│       └── img                   # Card, joker, planet and tarot images
├── src
│   ├── main.ts                   # Entry point
│   ├── controller
│   │   └── BalatroController.ts
│   ├── model
│   │   ├── BalatroModel.ts
│   │   ├── BalatroState.ts
│   │   ├── Card.ts
│   │   ├── Deck.ts
│   │   └── HandEvaluator.ts
│   ├── view
│   │   ├── BalatroView.ts
│   │   ├── ControlsRenderer.ts
│   │   ├── Dom.ts                # Element-creation helper
│   │   ├── HandRenderer.ts
│   │   ├── HeaderRenderer.ts
│   │   ├── JokersRenderer.ts
│   │   ├── ScorePreviewRenderer.ts
│   │   └── ScoreRenderer.ts
│   ├── styles
│   │   ├── theme.css             # Shared theme (identical in every app)
│   │   ├── docs.css              # TypeDoc theme (identical in every app)
│   │   └── balatro.css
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
npm start          # Dev server → http://localhost:5173/MVC_Projects_in_TypeScript/balatro/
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

- [Balatro — Wikipedia](https://en.wikipedia.org/wiki/Balatro)
- [List of poker hands — Wikipedia](https://en.wikipedia.org/wiki/List_of_poker_hands)
- [Fisher–Yates shuffle — Wikipedia](https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle)
- [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)
- [TypeDoc](https://typedoc.org/) · [Vite](https://vitejs.dev/) · [Jest](https://jestjs.io/) · [ESLint](https://eslint.org/)
