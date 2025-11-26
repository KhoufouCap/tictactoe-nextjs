'use client';

import { motion } from 'framer-motion';
import Cell from './Cell';
import { Board, Player } from '../utils/gameLogic';

interface GameBoardProps {
  board: Board;
  onCellClick: (index: number) => void;
  winningLine: number[] | null;
  gameOver: boolean;
}

export default function GameBoard({ board, onCellClick, winningLine, gameOver }: GameBoardProps) {
  return (
    <motion.div
      className="grid grid-cols-3 gap-3 w-full max-w-md p-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          onClick={() => onCellClick(index)}
          index={index}
          isWinning={winningLine?.includes(index) || false}
          disabled={gameOver}
        />
      ))}
    </motion.div>
  );
}
