'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import GameBoard from './components/GameBoard';
import GameStatus from './components/GameStatus';
import { 
  GameState, 
  Player, 
  createEmptyBoard, 
  checkWinner, 
  checkDraw 
} from './utils/gameLogic';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(),
    currentPlayer: 'X',
    winner: null,
    winningLine: null,
    isDraw: false,
  });

  const handleCellClick = (index: number) => {
    // Prevent moves if game is over or cell is already filled
    if (gameState.winner || gameState.isDraw || gameState.board[index]) {
      return;
    }

    // Create new board with the move
    const newBoard = [...gameState.board];
    newBoard[index] = gameState.currentPlayer;

    // Check for winner
    const { winner, line } = checkWinner(newBoard);
    
    // Check for draw (only if no winner)
    const isDraw = !winner && checkDraw(newBoard);

    // Update game state
    setGameState({
      board: newBoard,
      currentPlayer: gameState.currentPlayer === 'X' ? 'O' : 'X',
      winner,
      winningLine: line,
      isDraw,
    });
  };

  const handleReset = () => {
    setGameState({
      board: createEmptyBoard(),
      currentPlayer: 'X',
      winner: null,
      winningLine: null,
      isDraw: false,
    });
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 mb-2">
            Tic Tac Toe
          </h1>
          <p className="text-gray-400 text-center text-sm">Built with Next.js & Framer Motion</p>
        </motion.div>

        <GameStatus
          currentPlayer={gameState.currentPlayer}
          winner={gameState.winner}
          isDraw={gameState.isDraw}
          onReset={handleReset}
        />

        <GameBoard
          board={gameState.board}
          onCellClick={handleCellClick}
          winningLine={gameState.winningLine}
          gameOver={gameState.winner !== null || gameState.isDraw}
        />

        <motion.div
          className="mt-8 text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <p>Click any empty cell to make your move</p>
        </motion.div>
      </motion.div>
    </main>
  );
}
