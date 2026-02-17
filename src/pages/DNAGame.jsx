import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Volume2, VolumeX, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

import { LEVELS, BASE_PAIRS, generateCards } from '../components/dna-game/gameData';
import DNAHelix from '../components/dna-game/DNAHelix';
import LevelSelector from '../components/dna-game/LevelSelector';
import ScoreBoard from '../components/dna-game/ScoreBoard';
import GameBoard from '../components/dna-game/GameBoard';
import EducationalTooltip from '../components/dna-game/EducationalTooltip';
import LevelComplete from '../components/dna-game/LevelComplete';
import GameOver from '../components/dna-game/GameOver';

const GAME_STATES = {
  MENU: 'menu',
  PLAYING: 'playing',
  COMPLETE: 'complete',
  GAME_OVER: 'game_over',
};

export default function DNAGame() {
  const [gameState, setGameState] = useState(GAME_STATES.MENU);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [moves, setMoves] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showTip, setShowTip] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const [unlockedLevel, setUnlockedLevel] = useState(() => {
    const saved = localStorage.getItem('dna-game-unlocked');
    return saved ? parseInt(saved) : 1;
  });
  const [completedLevels, setCompletedLevels] = useState(() => {
    const saved = localStorage.getItem('dna-game-completed');
    return saved ? JSON.parse(saved) : {};
  });

  const timerRef = useRef(null);

  // Save progress
  useEffect(() => {
    localStorage.setItem('dna-game-unlocked', String(unlockedLevel));
    localStorage.setItem('dna-game-completed', JSON.stringify(completedLevels));
  }, [unlockedLevel, completedLevels]);

  // Timer
  useEffect(() => {
    if (gameState === GAME_STATES.PLAYING && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            setGameState(GAME_STATES.GAME_OVER);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [gameState]);

  const startLevel = useCallback((level) => {
    const config = LEVELS[level - 1];
    setCurrentLevel(level);
    setCards(generateCards(level));
    setFlippedCards([]);
    setScore(0);
    setCombo(0);
    setMoves(0);
    setMatchedPairs(0);
    setTimeLeft(config.timeLimit);
    setIsChecking(false);
    setGameState(GAME_STATES.PLAYING);
    setShowTip(true);
    setTimeout(() => setShowTip(false), 6000);
  }, []);

  const handleCardClick = useCallback((cardId) => {
    if (isChecking) return;
    if (flippedCards.length >= 2) return;

    setCards((prev) => prev.map((c) => c.id === cardId ? { ...c, isFlipped: true } : c));
    setFlippedCards((prev) => {
      const newFlipped = [...prev, cardId];

      if (newFlipped.length === 2) {
        setIsChecking(true);
        setMoves((m) => m + 1);

        setTimeout(() => {
          setCards((prevCards) => {
            const card1 = prevCards.find((c) => c.id === newFlipped[0]);
            const card2 = prevCards.find((c) => c.id === newFlipped[1]);

            if (!card1 || !card2) return prevCards;

            // Check if they form a valid base pair
            const isMatch = BASE_PAIRS[card1.base]?.complement === card2.base && card1.pairId === card2.pairId;

            if (isMatch) {
              const config = LEVELS[currentLevel - 1];
              const newCombo = combo + 1;
              setCombo(newCombo);
              const points = Math.round(100 * config.bonusMultiplier * newCombo);
              setScore((s) => s + points);
              setMatchedPairs((p) => {
                const newPairs = p + 1;
                if (newPairs >= config.pairs) {
                  clearInterval(timerRef.current);
                  setTimeout(() => {
                    setGameState(GAME_STATES.COMPLETE);
                    if (currentLevel >= unlockedLevel) {
                      setUnlockedLevel(Math.min(currentLevel + 1, 5));
                    }
                  }, 500);
                }
                return newPairs;
              });

              return prevCards.map((c) =>
                c.id === card1.id || c.id === card2.id ? { ...c, isMatched: true, isFlipped: true } : c
              );
            } else {
              setCombo(0);
              return prevCards.map((c) =>
                c.id === card1.id || c.id === card2.id ? { ...c, isFlipped: false } : c
              );
            }
          });

          setFlippedCards([]);
          setIsChecking(false);
        }, 700);
      }

      return newFlipped;
    });
  }, [isChecking, flippedCards, currentLevel, combo, unlockedLevel]);

  const calculateStars = () => {
    const config = LEVELS[currentLevel - 1];
    const timeRatio = timeLeft / config.timeLimit;
    const moveEfficiency = config.pairs / Math.max(moves, config.pairs);
    if (timeRatio > 0.6 && moveEfficiency > 0.7) return 3;
    if (timeRatio > 0.3 && moveEfficiency > 0.4) return 2;
    return 1;
  };

  const handleComplete = () => {
    const stars = calculateStars();
    const finalScore = score + (timeLeft * 5);
    setCompletedLevels((prev) => ({
      ...prev,
      [currentLevel]: {
        stars: Math.max(stars, prev[currentLevel]?.stars || 0),
        score: Math.max(finalScore, prev[currentLevel]?.score || 0),
      },
    }));
    setTotalScore((t) => t + finalScore);
  };

  useEffect(() => {
    if (gameState === GAME_STATES.COMPLETE) handleComplete();
  }, [gameState]);

  const levelConfig = LEVELS[currentLevel - 1];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-0 w-16 h-full -translate-y-1/2">
          <DNAHelix className="h-full" />
        </div>
        <div className="absolute top-1/2 right-0 w-16 h-full -translate-y-1/2 scale-x-[-1]">
          <DNAHelix className="h-full" />
        </div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-6 min-h-screen flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {gameState !== GAME_STATES.MENU && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  clearInterval(timerRef.current);
                  setGameState(GAME_STATES.MENU);
                }}
                className="text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            )}
            <div>
              <h1 className="text-lg md:text-xl font-black tracking-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">DNA</span>
                <span className="text-slate-300 ml-1.5">Match</span>
              </h1>
              {gameState !== GAME_STATES.MENU && (
                <div className="text-[10px] text-slate-500 font-medium">Level {currentLevel} · {levelConfig?.pairs} pairs</div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {gameState === GAME_STATES.PLAYING && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowTip((s) => !s)}
                className="text-slate-400 hover:text-cyan-400 hover:bg-slate-800"
              >
                <HelpCircle className="w-5 h-5" />
              </Button>
            )}
            <div className="text-xs text-slate-500 bg-slate-800/50 px-3 py-1.5 rounded-full">
              Total: <span className="text-cyan-400 font-bold">{totalScore + (gameState === GAME_STATES.PLAYING ? score : 0)}</span>
            </div>
          </div>
        </div>

        {/* Game Content */}
        <div className="flex-1 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {gameState === GAME_STATES.MENU && (
              <motion.div
                key="menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                <LevelSelector
                  unlockedLevel={unlockedLevel}
                  completedLevels={completedLevels}
                  onSelectLevel={startLevel}
                />
              </motion.div>
            )}

            {gameState === GAME_STATES.PLAYING && (
              <motion.div
                key="playing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full space-y-4 md:space-y-6"
              >
                <ScoreBoard
                  score={score}
                  combo={combo}
                  timeLeft={timeLeft}
                  moves={moves}
                  matchedPairs={matchedPairs}
                  totalPairs={levelConfig.pairs}
                />
                <GameBoard
                  cards={cards}
                  onCardClick={handleCardClick}
                  disabled={isChecking}
                />
              </motion.div>
            )}

            {gameState === GAME_STATES.COMPLETE && (
              <motion.div
                key="complete"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                <LevelComplete
                  level={currentLevel}
                  score={score + timeLeft * 5}
                  timeLeft={timeLeft}
                  moves={moves}
                  stars={calculateStars()}
                  isLastLevel={currentLevel >= 5}
                  onNext={() => startLevel(currentLevel + 1)}
                  onRetry={() => startLevel(currentLevel)}
                  onHome={() => setGameState(GAME_STATES.MENU)}
                />
              </motion.div>
            )}

            {gameState === GAME_STATES.GAME_OVER && (
              <motion.div
                key="gameover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                <GameOver
                  level={currentLevel}
                  score={score}
                  onRetry={() => startLevel(currentLevel)}
                  onHome={() => setGameState(GAME_STATES.MENU)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Educational Tooltip */}
        <EducationalTooltip
          tip={levelConfig?.tip}
          show={showTip && gameState === GAME_STATES.PLAYING}
          onClose={() => setShowTip(false)}
        />
      </div>
    </div>
  );
}