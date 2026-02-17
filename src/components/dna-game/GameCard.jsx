import React from 'react';
import { motion } from 'framer-motion';
import { BASE_PAIRS } from './gameData';

export default function GameCard({ card, onClick, disabled }) {
  const baseInfo = BASE_PAIRS[card.base];
  const isRevealed = card.isFlipped || card.isMatched;

  return (
    <motion.button
      onClick={() => !disabled && !card.isMatched && !card.isFlipped && onClick(card.id)}
      className="relative w-full aspect-square perspective-1000"
      whileHover={!isRevealed && !disabled ? { scale: 1.05 } : {}}
      whileTap={!isRevealed && !disabled ? { scale: 0.95 } : {}}
      disabled={disabled || card.isMatched || card.isFlipped}
      layout
    >
      <motion.div
        className="w-full h-full relative"
        initial={false}
        animate={{ rotateY: isRevealed ? 180 : 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Card Back */}
        <div
          className="absolute inset-0 rounded-xl border-2 border-slate-600/40 bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-sm flex items-center justify-center"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="relative">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-cyan-500/30 flex items-center justify-center">
              <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-br from-cyan-400/40 to-emerald-400/40" />
            </div>
            <div className="absolute inset-0 w-8 h-8 md:w-10 md:h-10 rounded-full border border-emerald-500/20 animate-ping" style={{ animationDuration: '3s' }} />
          </div>
        </div>

        {/* Card Front */}
        <div
          className={`absolute inset-0 rounded-xl border-2 ${baseInfo.borderColor} bg-gradient-to-br ${baseInfo.bgColor} backdrop-blur-sm flex flex-col items-center justify-center gap-1`}
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          {card.isMatched && (
            <motion.div
              className="absolute inset-0 rounded-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.3, 0] }}
              transition={{ duration: 1 }}
              style={{ backgroundColor: baseInfo.color }}
            />
          )}
          <span
            className="text-2xl md:text-4xl font-black tracking-tight"
            style={{ color: baseInfo.color }}
          >
            {card.base}
          </span>
          <span className="text-[10px] md:text-xs text-slate-400 font-medium">
            {baseInfo.name}
          </span>
        </div>
      </motion.div>
    </motion.button>
  );
}