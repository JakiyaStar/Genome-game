import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, X } from 'lucide-react';

export default function EducationalTooltip({ tip, show, onClose }) {
  return (
    <AnimatePresence>
      {show && tip && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-50"
        >
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-cyan-500/30 rounded-2xl p-5 shadow-2xl shadow-cyan-500/10">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/10 shrink-0">
                <Lightbulb className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-semibold text-cyan-300">{tip.title}</h4>
                  <button
                    onClick={onClose}
                    className="p-1 rounded-lg hover:bg-slate-700/50 transition-colors shrink-0 ml-2"
                  >
                    <X className="w-4 h-4 text-slate-500" />
                  </button>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{tip.fact}</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}