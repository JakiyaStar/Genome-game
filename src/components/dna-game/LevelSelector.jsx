import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Star, ChevronRight } from 'lucide-react';
import { LEVELS } from './gameData';

export default function LevelSelector({ unlockedLevel, completedLevels, onSelectLevel }) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <motion.h2
          className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-400"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Select Level
        </motion.h2>
        <p className="text-slate-500 text-sm mt-2">Match DNA base pairs to progress</p>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-5 gap-2 md:gap-3">
        {LEVELS.map((level, idx) => {
          const isUnlocked = level.level <= unlockedLevel;
          const isCompleted = completedLevels[level.level];
          const stars = isCompleted ? completedLevels[level.level].stars || 0 : 0;

          return (
            <motion.button
              key={level.level}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.03 }}
              onClick={() => isUnlocked && onSelectLevel(level.level)}
              disabled={!isUnlocked}
              className={`relative group rounded-xl border p-3 md:p-4 transition-all duration-200 ${
                isUnlocked
                  ? isCompleted
                    ? 'bg-emerald-500/10 border-emerald-500/30 hover:border-emerald-400/60 hover:bg-emerald-500/20'
                    : 'bg-slate-800/60 border-cyan-500/30 hover:border-cyan-400/60 hover:bg-slate-700/60'
                  : 'bg-slate-900/40 border-slate-700/30 opacity-50 cursor-not-allowed'
              }`}
            >
              {!isUnlocked && (
                <Lock className="w-3 h-3 text-slate-600 absolute top-1.5 right-1.5" />
              )}
              {isCompleted && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
                  <ChevronRight className="w-3 h-3 text-white" />
                </div>
              )}
              <div className={`text-lg md:text-xl font-bold ${
                isUnlocked ? 'text-white' : 'text-slate-600'
              }`}>
                {level.level}
              </div>
              <div className="flex justify-center gap-0.5 mt-1">
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    className={`w-2.5 h-2.5 md:w-3 md:h-3 ${
                      s <= stars ? 'text-yellow-400 fill-yellow-400' : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>
              <div className="text-[9px] md:text-[10px] text-slate-500 mt-1">
                {level.pairs} pairs
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}