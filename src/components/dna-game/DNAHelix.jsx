import React from 'react';
import { motion } from 'framer-motion';

export default function DNAHelix({ className = '' }) {
  const strandPoints = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className={`relative overflow-hidden pointer-events-none ${className}`}>
      <svg viewBox="0 0 60 400" className="w-full h-full opacity-20">
        {strandPoints.map((i) => {
          const y = 20 + i * 32;
          const x1 = 30 + Math.sin(i * 0.8) * 18;
          const x2 = 30 - Math.sin(i * 0.8) * 18;
          const behindStrand = Math.sin(i * 0.8) > 0;

          return (
            <g key={i}>
              {/* Connection rung */}
              <motion.line
                x1={x1} y1={y} x2={x2} y2={y}
                stroke={i % 2 === 0 ? '#22d3ee' : '#34d399'}
                strokeWidth="1"
                strokeOpacity="0.4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              />
              {/* Strand 1 dot */}
              <motion.circle
                cx={x1} cy={y} r="3"
                fill={behindStrand ? '#a78bfa' : '#22d3ee'}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
              />
              {/* Strand 2 dot */}
              <motion.circle
                cx={x2} cy={y} r="3"
                fill={behindStrand ? '#22d3ee' : '#a78bfa'}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 + 0.05, duration: 0.3 }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}