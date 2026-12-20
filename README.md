# Gaymbling

A fictional-credit casino arcade inspired by imaginary shopping sites. The interface is designed as a refined charcoal-black and brass casino lounge, with original artwork.

**Entertainment simulation only (18+).** No real-money purchases, payments, redemption, prizes, trading, bank details, or transfer between players. Cash-in gives free fictional credits, and cash-out removes them for a local demo receipt. It is not a treatment for gambling-related harms.

## Run locally
Requires a static web server (ES modules). No dependencies or backend:
```sh
npm start
```
Open http://localhost:5173. Alternatively use any static host.

## Features
- Ten playable casino-style games: roulette, simplified blackjack, classic slots, simplified baccarat, double dice, coin toss, higher/lower, mini keno, fortune wheel, scratch card.
- Fictional credit ledger persisted locally, validated simulated wallet operations and local activity history.
- Search and category filtering, responsive game lobby, keyboard-friendly dialogs, reduced-motion support.
- Session pause, configurable round limit (10/20/30), and reset.
- Original generated hero and game card artwork.
- Distinct game animations, accurate numbered wheel landing, and opt-in synthesized sound effects. Reduced-motion preferences are honored.
- Rules and returns shown before play. Game results use local randomness; not regulated or audited gambling software.

## Testing
```sh
npm test
```

## Hosting
Live site: [Gaymbling](https://nagazta.github.io/gaymbling/). The public repository is published through GitHub Pages from the root of the main branch, over HTTPS.

## Live QA (2026-12-20)
- All ten games passed a live browser smoke test: zero-stake rejection, round settlement, result display, updated fictional-credit balance, and sequential session counter.
- Cash-in/cash-out, invalid amount rejection, local activity, balance persistence after reload, lobby search and category filtering, Keno pick validation, and session pause/limit blocking passed.
- Desktop lobby visually inspected. A separate mobile viewport and exhaustive outcome coverage are not yet verified.

## Architecture
- index.html: lobby and dialog layout
- styles.css: responsive bespoke design system
- app.js: UI, session and wallet interactions
- games.js: rules, random draws and credit accounting
- tests/: Node test suite
- assets/: optimized original imagery
