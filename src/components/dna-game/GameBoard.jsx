import React from 'react';
import { motion } from 'framer-motion';
import GameCard from './GameCard';

export default function GameBoard({ cards, onCardClick, disabled }) {
  const count = cards.length;
  const cols = count <= 8 ? 4 : count <= 12 ? 4 : count <= 16 ? 4 : count <= 20 ? 5 : 6;

  return (
    <motion.div
      className="grid gap-2 md:gap-3 w-full max-w-lg mx-auto"
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.03, duration: 0.3 }}
        >
          <GameCard card={card} onClick={onCardClick} disabled={disabled} />
        </motion.div>
      ))}
    </motion.div>
  );
}