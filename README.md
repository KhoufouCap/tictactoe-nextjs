# Tic Tac Toe Game

An animated Tic Tac Toe game built with Next.js, TypeScript, and Framer Motion.

## Features

- ✨ Smooth animations using Framer Motion
- 🎮 Interactive gameplay for two players
- 🏆 Winner detection with highlighting
- 🎨 Modern, responsive design with Tailwind CSS
- 🔄 Reset and play again functionality

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to play the game.

## How to Play

1. Player X starts first
2. Click on any empty cell to place your mark
3. Players alternate turns
4. First player to get 3 in a row (horizontally, vertically, or diagonally) wins
5. If all cells are filled with no winner, the game is a draw
6. Click "Play Again" to start a new game

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS framework

## Project Structure

```
app/
├── components/
│   ├── Cell.tsx          # Individual game cell
│   ├── GameBoard.tsx     # 3x3 game board
│   └── GameStatus.tsx    # Status display and controls
├── utils/
│   └── gameLogic.ts      # Game logic and winner detection
├── globals.css           # Global styles
├── layout.tsx            # Root layout
└── page.tsx              # Main game page
```

## License

MIT
