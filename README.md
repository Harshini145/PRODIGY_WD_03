# Tic Tac Glow 🎉 — Tic-Tac-Toe Web Application

A bright, colorful tic-tac-toe game built for **Task-03: Tic-Tac-Toe Web Application**.

## Features

- **Two game modes** — play 2 Players locally, or Vs Computer against an unbeatable AI
- **Unbeatable AI** — computer opponent powered by the minimax algorithm (best it can do is force a draw)
- **Scoreboard** — tracks wins for Player X, Player O / Computer, and draws across rounds
- **Win highlighting** — the winning row/column/diagonal lights up in yellow
- **Turn indicator** — always shows whose turn it is
- **New Round / Reset Scores** — start a fresh round without losing the scoreboard, or wipe it clean
- **Fully responsive** — board and layout scale down for mobile screens

## Files

| File          | Purpose                                      |
|---------------|-----------------------------------------------|
| `Task3.html`  | Page structure (mode toggle, scoreboard, board, actions) |
| `Task3.css`   | Bright color palette, board/cell styling, animations |
| `Task3.js`    | Game logic — move handling, win detection, minimax AI, scoreboard |

## How to run

1. Keep all three files (`Task3.html`, `Task3.css`, `Task3.js`) in the **same folder**.
2. Open `Task3.html` in any browser (double-click it, or use a Live Server extension).
3. An internet connection is needed for the Google Fonts (Baloo 2, Nunito) to load.

## Tech used

- HTML5
- CSS3 (CSS variables, Grid, Flexbox, animations, media queries)
- Vanilla JavaScript (no frameworks/libraries) — includes a minimax algorithm for the AI opponent
