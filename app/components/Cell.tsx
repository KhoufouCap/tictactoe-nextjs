'use client';

import { motion } from 'framer-motion';
import { Player } from '../utils/gameLogic';

interface CellProps {
  value: Player;
  onClick: () => void;
  index: number;
  isWinning: boolean;
  disabled: boolean;
}

export default function Cell({ value, onClick, index, isWinning, disabled }: CellProps) {
  return (
    <motion.button
      className={`
        aspect-square w-full rounded-lg
        flex items-center justify-center
        text-5xl font-bold
        transition-all duration-200
        ${isWinning 
          ? 'bg-green-500/30 border-2 border-green-400' 
          : 'bg-gray-800/50 border-2 border-gray-700 hover:bg-gray-700/50'
        }
        ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
        ${value === 'X' ? 'text-blue-400' : value === 'O' ? 'text-red-400' : 'text-gray-500'}
      `}
      onClick={onClick}
      disabled={disabled || value !== null}
      whileHover={!disabled && value === null ? { scale: 1.05 } : {}}
      whileTap={!disabled && value === null ? { scale: 0.95 } : {}}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 20,
        delay: index * 0.05,
      }}
    >
      {value && (
        <motion.span
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 15,
          }}
        >
          {value}
        </motion.span>
      )}
    </motion.button>
  );
}
