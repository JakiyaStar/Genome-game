import React from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowRight, RotateCcw, Trophy, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LevelComplete({ level, score, timeLeft, moves, stars, isLastLevel, onNext, onRetry, onHome }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-sm mx-auto text-center"
    >
      <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-yellow-400/20 to-orange-400/20 border border-yellow-500/30 flex items-center justify-center mb-4"
        >
          <Trophy className="w-8 h-8 text-yellow-400" />
        </motion.div>

        <h3 className="text-xl font-bold text-white mb-1">Level {level} Complete!</h3>
        <p className="text-slate-400 text-sm mb-6">Great work with DNA base pairing!</p>

        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <motion.div
              key={s}
              initial={{ opacity: 0, y: 20, rotate: -30 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.3 + s * 0.15, type: 'spring' }}
            >
              <Star
                className={`w-8 h-8 ${
                  s <= stars ? 'text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]' : 'text-slate-700'
                }`}
              />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-slate-900/50 rounded-lg p-3">
            <div className="text-lg font-bold text-cyan-400">{score}</div>
            <div className="text-[10px] text-slate-500">Score</div>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-3">
            <div className="text-lg font-bold text-emerald-400">{timeLeft}s</div>
            <div className="text-[10px] text-slate-500">Time Left</div>
          </div>
          <div className="bg-slate-900/50 rounded-lg p-3">
            <div className="text-lg font-bold text-violet-400">{moves}</div>
            <div className="text-[10px] text-slate-500">Moves</div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={onHome}
            className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <Home className="w-4 h-4 mr-1" /> Levels
          </Button>
          <Button
            variant="outline"
            onClick={onRetry}
            className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <RotateCcw className="w-4 h-4 mr-1" /> Retry
          </Button>
          {!isLastLevel && (
            <Button
              onClick={onNext}
              className="flex-1 bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white border-0"
            >
              Next <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}