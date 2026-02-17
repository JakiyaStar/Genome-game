import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Home, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GameOver({ level, score, onRetry, onHome }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-sm mx-auto text-center"
    >
      <div className="bg-slate-800/80 backdrop-blur-xl border border-red-500/20 rounded-2xl p-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="w-16 h-16 mx-auto rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mb-4"
        >
          <AlertTriangle className="w-8 h-8 text-red-400" />
        </motion.div>

        <h3 className="text-xl font-bold text-white mb-1">Time's Up!</h3>
        <p className="text-slate-400 text-sm mb-2">Level {level}</p>
        <p className="text-slate-500 text-xs mb-6">
          Don't worry — DNA replication needs practice too!
        </p>

        <div className="bg-slate-900/50 rounded-lg p-3 mb-6">
          <div className="text-lg font-bold text-cyan-400">{score}</div>
          <div className="text-[10px] text-slate-500">Score Earned</div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onHome}
            className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <Home className="w-4 h-4 mr-1" /> Levels
          </Button>
          <Button
            onClick={onRetry}
            className="flex-1 bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white border-0"
          >
            <RotateCcw className="w-4 h-4 mr-1" /> Try Again
          </Button>
        </div>
      </div>
    </motion.div>
  );
}