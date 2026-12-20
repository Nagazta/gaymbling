# Gaymbling

A fictional-credit casino arcade inspired by imaginary shopping sites. The interface is designed as a refined dark emerald and brass casino lounge, with original artwork.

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
- Rules and returns shown before play. Game results use local randomness; not regulated or audited gambling software.

## Testing
```sh
npm test
```

## Hosting
Static website, suitable for GitHub Pages or another static host. This repository is private at creation; GitHub Pages availability depends on the account plan and repository settings. No live deployment configured.

## Architecture
- index.html: lobby and dialog layout
- styles.css: responsive bespoke design system
- app.js: UI, session and wallet interactions
- games.js: rules, random draws and credit accounting
- tests/: Node test suite
- assets/: optimized original imagery
