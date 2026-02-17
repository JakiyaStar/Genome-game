import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Clock, Target, Flame } from 'lucide-react';

export default function ScoreBoard({ score, combo, timeLeft, moves, matchedPairs, totalPairs }) {
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const stats = [
    { icon: Zap, label: 'Score', value: score, color: 'text-yellow-400' },
    { icon: Flame, label: 'Combo', value: `${combo}x`, color: combo > 1 ? 'text-orange-400' : 'text-slate-500' },
    { icon: Clock, label: 'Time', value: formatTime(timeLeft), color: timeLeft <= 10 ? 'text-red-400' : 'text-cyan-400' },
    { icon: Target, label: 'Pairs', value: `${matchedPairs}/${totalPairs}`, color: 'text-emerald-400' },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 md:gap-4">
      {stats.map(({ icon: Icon, label, value, color }) => (
        <motion.div
          key={label}
          className="bg-slate-800/60 backdrop-blur-sm rounded-xl border border-slate-700/50 p-2 md:p-3 text-center"
          layout
        >
          <Icon className={`w-4 h-4 mx-auto mb-1 ${color}`} />
          <motion.div
            key={String(value)}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className={`text-sm md:text-lg font-bold ${color}`}
          >
            {value}
          </motion.div>
          <div className="text-[10px] md:text-xs text-slate-500 mt-0.5">{label}</div>
        </motion.div>
      ))}
    </div>
  );
}