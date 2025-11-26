'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Player } from '../utils/gameLogic';

interface GameStatusProps {
  currentPlayer: Player;
  winner: Player;
  isDraw: boolean;
  onReset: () => void;
}

export default function GameStatus({ currentPlayer, winner, isDraw, onReset }: GameStatusProps) {
  const getStatusMessage = () => {
    if (winner) {
      return `🎉 Player ${winner} Wins!`;
    }
    if (isDraw) {
      return "🤝 It's a Draw!";
    }
    return `Current Turn: Player ${currentPlayer}`;
  };

  const getStatusColor = () => {
    if (winner) return 'text-green-400';
    if (isDraw) return 'text-yellow-400';
    return currentPlayer === 'X' ? 'text-blue-400' : 'text-red-400';
  };

  return (
    <div className="flex flex-col items-center gap-6 mb-8">
      <AnimatePresence mode="wait">
        <motion.h1
          key={getStatusMessage()}
          className={`text-4xl font-bold ${getStatusColor()}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          {getStatusMessage()}
        </motion.h1>
      </AnimatePresence>

      {(winner || isDraw) && (
        <motion.button
          className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 
                     rounded-lg font-semibold text-white shadow-lg
                     hover:from-purple-600 hover:to-pink-600 
                     transition-all duration-200"
          onClick={onReset}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20,
          }}
        >
          Play Again
        </motion.button>
      )}

      {!winner && !isDraw && (
        <motion.button
          className="px-6 py-2 bg-gray-700 rounded-lg font-semibold text-white
                     hover:bg-gray-600 transition-all duration-200"
          onClick={onReset}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Reset Game
        </motion.button>
      )}
    </div>
  );
}
