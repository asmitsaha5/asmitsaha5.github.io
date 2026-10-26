---
title: Chess Game
order: 1
summary: A web chess app with a Minimax AI opponent, built with React and deployed on Vercel.
tech: [React.js, chess.js, react-chessboard, Minimax, Alpha-Beta Pruning, Vercel]
live: https://chess-game-as.vercel.app/
repo: https://github.com/asmitsaha5/chess-game
image: /assets/img/chess.png
---

## Overview
A responsive chess web app where you can play against a computer opponent or a friend on the same screen. It is deployed publicly on Vercel.

## What it does
- Validates legal moves and tracks the full game state, with drag-and-drop play and board orientation.
- Offers a computer opponent at three difficulty levels: random moves, greedy move scoring, and a Minimax search with Alpha-Beta pruning for the hardest level.
- Offers a local two-player mode.
- Handles check, checkmate, stalemate and draws, plus pawn promotion, undo, captured-piece tracking, move history and restart.
- Includes switchable board themes.

## What I learned
Alpha-Beta pruning cuts the number of positions the AI has to evaluate, and that is what makes the hardest level playable in the browser. Implementing it connected the game-tree search I studied in my AI coursework to something I could play against.