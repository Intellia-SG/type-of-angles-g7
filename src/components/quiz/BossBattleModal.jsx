import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { AngleVisual } from '../shared/AngleVisual.jsx';
import { makeQuestion } from '../../data/questionBank.js';
import { narrate } from '../../utils/audio.js';
import { bossStartNarration, bossWinNarration } from '../../utils/narration.js';

export function BossBattleModal({ world, muted, onClose, onVictory }) {
  const boss = world.boss || { name: 'Master Inspector', emoji: '👑', reward: 'Grand Tower Badge' };

  const [qIndex, setQIndex] = useState(0);
  const [qData, setQData] = useState(() => makeQuestion(world.id));
  const [lives, setLives] = useState(3);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isVictory, setIsVictory] = useState(false);
  const [isDefeated, setIsDefeated] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    narrate(bossStartNarration(boss.name), !muted);
  }, []);

  const handleOptionClick = (idx) => {
    if (selectedIdx != null || lives <= 0 || isVictory) return;

    setSelectedIdx(idx);
    const isCorrect = idx === qData.correctIndex;

    if (isCorrect) {
      setFeedback({ type: 'correct', text: 'Critical Hit! Direct geometrical calculation!' });
      setTimeout(() => {
        setFeedback(null);
        setSelectedIdx(null);
        if (qIndex < 4) {
          setQIndex(qIndex + 1);
          setQData(makeQuestion(world.id));
        } else {
          // 5/5 Won!
          setIsVictory(true);
          narrate(bossWinNarration(boss.name), !muted);
          try {
            confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
          } catch (e) {}
          if (onVictory) onVictory(boss);
        }
      }, 1000);
    } else {
      const nextLives = lives - 1;
      setLives(nextLives);
      setFeedback({ type: 'incorrect', text: `Shield damaged! ${qData.explanation}` });
      setTimeout(() => {
        setFeedback(null);
        setSelectedIdx(null);
        if (nextLives <= 0) {
          setIsDefeated(true);
        } else {
          if (qIndex < 4) {
            setQIndex(qIndex + 1);
            setQData(makeQuestion(world.id));
          }
        }
      }, 1200);
    }
  };

  const retryBoss = () => {
    setQIndex(0);
    setLives(3);
    setSelectedIdx(null);
    setIsVictory(false);
    setIsDefeated(false);
    setFeedback(null);
    setQData(makeQuestion(world.id));
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-5 fade-in-up">
      <div className="w-full max-w-2xl bg-[#14082c]/95 border-2 border-rose-500/60 rounded-3xl p-5 sm:p-7 shadow-[0_0_50px_rgba(244,63,94,0.4)] flex flex-col items-center text-center relative overflow-hidden">
        {/* Boss Header Banner */}
        <div className="w-full flex items-center justify-between mb-3 border-b border-white/10 pb-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl animate-bounce">{boss.emoji}</span>
            <div className="text-left">
              <span className="bg-rose-950 text-rose-300 border border-rose-500/40 text-[10px] font-black px-2 py-0.5 rounded-md uppercase">
                BOSS BATTLE
              </span>
              <h3 className="font-display font-900 text-lg sm:text-xl text-white">
                {boss.name}
              </h3>
            </div>
          </div>

          {/* Lives Counter */}
          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map(h => (
              <span key={h} className="text-xl sm:text-2xl drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]">
                {h <= lives ? '❤️' : '🖤'}
              </span>
            ))}
          </div>
        </div>

        {/* Victory Screen */}
        {isVictory ? (
          <div className="flex flex-col items-center gap-4 py-6 fade-in-up">
            <span className="text-6xl animate-bounce">🏆⭐</span>
            <h3 className="font-display font-900 text-3xl text-amber-300">
              {boss.name} Defeated!
            </h3>
            <p className="text-slate-200 text-sm font-bold max-w-md">
              Outstanding engineering skills! You survived the 5-question onslaught and earned the <span className="text-amber-400 font-extrabold">{boss.reward}</span>!
            </p>
            <button
              onClick={onClose}
              className="btn-gold font-display font-900 text-base px-8 py-3 rounded-full mt-2 cursor-pointer shadow-lg"
            >
              Claim Badge & Return 🎖️
            </button>
          </div>
        ) : isDefeated ? (
          /* Defeat Screen */
          <div className="flex flex-col items-center gap-4 py-6 fade-in-up">
            <span className="text-6xl">🥺</span>
            <h3 className="font-display font-900 text-3xl text-rose-400">
              Boss Defeated You!
            </h3>
            <p className="text-slate-300 text-sm font-bold max-w-md">
              Vertex says: "The structural pressure was intense! Review the angle rules and challenge the boss again!"
            </p>
            <div className="flex items-center gap-3 mt-2">
              <button
                onClick={retryBoss}
                className="btn-gold font-display font-900 text-sm px-6 py-2.5 rounded-full cursor-pointer shadow-lg"
              >
                🔁 Retry Boss
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-display font-bold text-sm cursor-pointer"
              >
                Exit Battle
              </button>
            </div>
          </div>
        ) : (
          /* Active Boss Question */
          <div className="w-full flex flex-col items-center gap-3">
            {/* Question Progress Tracker */}
            <div className="w-full flex items-center justify-between text-xs font-bold text-slate-300 mb-1">
              <span>Boss Challenge {qIndex + 1} of 5</span>
              <span className="text-amber-300">Reward: {boss.reward}</span>
            </div>

            {/* Diagram */}
            <div className="bg-[#0b031c] border border-white/15 rounded-2xl p-3 shadow-inner flex items-center justify-center">
              <AngleVisual
                type={qData.visual || 'single'}
                data={qData.visualData}
                compact={true}
              />
            </div>

            {/* Prompt */}
            <p className="font-display font-900 text-white text-base sm:text-lg max-w-lg leading-snug">
              {qData.questionText}
            </p>

            {/* Options 2x2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full mt-1">
              {qData.options.map((opt, idx) => {
                let btnStyle = "bg-[#180a36] hover:bg-[#251052] border border-white/20 text-white";
                if (selectedIdx != null) {
                  if (idx === qData.correctIndex) {
                    btnStyle = "bg-emerald-600 text-white border-2 border-emerald-300 font-black shadow-lg";
                  } else if (idx === selectedIdx) {
                    btnStyle = "bg-rose-600 text-white border-2 border-rose-300 font-black animate-shake";
                  } else {
                    btnStyle = "bg-white/5 text-slate-500 opacity-40";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedIdx != null}
                    onClick={() => handleOptionClick(idx)}
                    className={`py-3 px-4 rounded-xl font-display font-900 text-sm transition cursor-pointer ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Temporary Feedback text */}
            {feedback && (
              <span className={`text-xs font-bold ${feedback.type === 'correct' ? 'text-emerald-300' : 'text-rose-300'}`}>
                {feedback.text}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
