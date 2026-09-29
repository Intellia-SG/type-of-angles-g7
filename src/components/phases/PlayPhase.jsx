import React, { useState, useEffect, useRef } from 'react';
import { FloatingSymbols } from '../shared/FloatingNumbers.jsx';
import { WORLDS } from '../../config/worlds.config.js';
import { makeQuestion } from '../../data/questionBank.js';
import { QuestionRenderer } from '../quiz/QuestionRenderer.jsx';
import { calcStars, calcXP } from '../../utils/scoring.js';
import { narrate, stopNarration } from '../../utils/audio.js';
import {
  playCorrectNarration,
  playWrongNarration,
  districtCompleteNarration
} from '../../utils/narration.js';

export function PlayPhase({
  worldIndex,
  muted,
  addXp,
  onFinish,
  onAnswerLogged
}) {
  const world = WORLDS[worldIndex] || WORLDS[0];

  const [qIndex, setQIndex] = useState(0);
  const [qData, setQData] = useState(() => makeQuestion(worldIndex));
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [popupState, setPopupState] = useState(null);

  const timerRef = useRef(null);

  useEffect(() => {
    stopNarration();
    setQData(makeQuestion(worldIndex));
    setSelectedIdx(null);
    setPopupState(null);
    return () => {
      stopNarration();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [qIndex, worldIndex]);

  const restartQuiz = () => {
    stopNarration();
    setQIndex(0);
    setLives(3);
    setStreak(0);
    setCorrectCount(0);
    setSelectedIdx(null);
    setPopupState(null);
    setQData(makeQuestion(worldIndex));
  };

  const handleOptionClick = (idx) => {
    if (selectedIdx != null || lives <= 0 || popupState != null) return;

    stopNarration();
    setSelectedIdx(idx);
    const isCorrect = idx === qData.correctIndex;

    let updatedLives = lives;
    let updatedCorrectCount = correctCount;
    let updatedStreak = streak;

    if (isCorrect) {
      updatedCorrectCount = correctCount + 1;
      updatedStreak = streak + 1;
      setCorrectCount(updatedCorrectCount);
      setStreak(updatedStreak);

      const xpEarned = calcXP({ isCorrect: true, streak: updatedStreak });
      addXp(xpEarned);

      narrate(playCorrectNarration(updatedCorrectCount), !muted);

      setPopupState({
        type: 'correct',
        title: 'Correct! 🎉',
        text: qData.explanation
      });
    } else {
      updatedLives = lives - 1;
      updatedStreak = 0;
      setLives(updatedLives);
      setStreak(0);

      narrate(playWrongNarration(qIndex), !muted);

      setPopupState({
        type: 'incorrect',
        title: 'Not quite!',
        text: `Solution: ${qData.explanation}`
      });
    }

    if (onAnswerLogged) {
      onAnswerLogged({
        isCorrect,
        qIndex,
        totalCorrect: updatedCorrectCount,
        streak: updatedStreak
      });
    }

    // Auto-advance after 1.1s
    timerRef.current = setTimeout(() => {
      setPopupState(null);
      if (updatedLives > 0) {
        if (qIndex < 9) {
          setQIndex(i => i + 1);
        } else {
          // Finished all 10 questions!
          const stars = calcStars(updatedCorrectCount);
          narrate(districtCompleteNarration(stars), !muted);
          onFinish(worldIndex, stars);
        }
      }
    }, 1100);
  };

  const isGameOver = lives <= 0;
  const progressPercent = Math.round(((qIndex + 1) / 10) * 100);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      {/* Center 1-Second Pop-up Overlay */}
      {popupState && !isGameOver && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 fade-in-up">
          <div
            className={`w-88 sm:w-[440px] rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col items-center text-center border-4 border-white/20 scale-105 transition-all duration-300 ${
              popupState.type === 'correct'
                ? 'bg-gradient-to-b from-emerald-500 via-green-600 to-emerald-700 text-white shadow-[0_0_50px_rgba(52,211,153,0.7)]'
                : 'bg-gradient-to-b from-rose-500 via-red-600 to-rose-700 text-white shadow-[0_0_50px_rgba(244,63,94,0.7)]'
            }`}
          >
            <span className="text-6xl sm:text-7xl mb-2 drop-shadow-lg animate-bounce">
              {popupState.type === 'correct' ? '🎉' : '📐'}
            </span>
            <h3 className="font-display font-900 text-2xl sm:text-3xl text-white mb-2 leading-tight">
              {popupState.title}
            </h3>
            <p className="font-extrabold text-sm sm:text-base text-slate-100 leading-relaxed max-w-sm">
              {popupState.text}
            </p>
          </div>
        </div>
      )}

      <div className="w-full max-w-3xl flex flex-col items-center text-center fade-in-up z-20 my-auto">
        {/* Top Navigation Row: Back to Worlds Button */}
        <div className="w-full flex items-center justify-start mb-1 shrink-0">
          <button
            onClick={() => onFinish(worldIndex, null)}
            className="bg-[#1c0e3a]/90 hover:bg-[#2e175c] border border-purple-400/40 text-slate-200 font-display font-900 text-xs sm:text-sm px-3.5 py-1 rounded-full flex items-center gap-1.5 cursor-pointer shadow-md transition"
          >
            <span>← Worlds</span>
          </button>
        </div>

        {/* Main Quiz Card Frame */}
        <div className="w-full bg-[#150a36]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center relative overflow-y-auto max-h-[90vh] play-card">
          {/* Top World Header Pill */}
          <div className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 text-white font-display font-900 text-sm sm:text-base px-5 py-1 rounded-full shadow-[0_0_25px_rgba(52,211,153,0.6)] mb-1.5 flex items-center gap-2 shrink-0">
            <span>{world.emoji}</span>
            <span>{world.name}</span>
          </div>

          {/* Stats Bar: Score Badge | 3 Hearts | Streak Badge */}
          <div className="w-full flex items-center justify-between px-2 sm:px-8 mb-1.5 shrink-0">
            {/* Score Badge */}
            <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-inner">
              <span className="text-amber-400 text-sm">⭐</span>
              <span className="font-display font-900 text-white text-xs sm:text-sm">
                {correctCount * 10} XP
              </span>
            </div>

            {/* Lives / Hearts */}
            <div className="flex items-center gap-1">
              {[1, 2, 3].map(h => (
                <span
                  key={h}
                  className="text-lg sm:text-xl drop-shadow-[0_0_10px_rgba(239,68,68,0.7)]"
                >
                  {h <= lives ? '❤️' : '🖤'}
                </span>
              ))}
            </div>

            {/* Streak Counter Badge */}
            <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-inner">
              <span className="text-amber-400 text-sm">🔥</span>
              <span className="font-display font-900 text-amber-300 text-xs sm:text-sm">
                {streak}x
              </span>
            </div>
          </div>

          {/* Progress Header Text */}
          <div className="w-full flex items-center justify-between text-xs sm:text-sm font-display font-900 text-slate-200 px-1 mb-1 shrink-0">
            <span>Question {qIndex + 1} of 10</span>
            <span>{progressPercent}% Complete</span>
          </div>

          {/* Horizontal Progress Bar */}
          <div className="w-full h-2 bg-purple-950/80 rounded-full mb-2 overflow-hidden border border-purple-500/20 shrink-0">
            <div
              className="h-full bg-cyan-400 rounded-full transition-all duration-300 shadow-[0_0_12px_rgba(56,189,248,0.85)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Out of Hearts Screen */}
          {isGameOver ? (
            <div className="w-full my-auto flex flex-col items-center justify-center gap-4 py-6 shrink-0 fade-in-up">
              <span className="text-5xl sm:text-6xl drop-shadow-lg">🥺</span>
              <h3 className="font-display font-900 text-rose-500 text-2xl sm:text-3xl">
                Out of Hearts!
              </h3>
              <p className="font-extrabold text-slate-200 text-xs sm:text-sm max-w-md text-center leading-relaxed">
                Vertex says: "Don't worry! Engineering takes practice. Let's calibrate and try this district again!"
              </p>

              {/* Retry / Quit Buttons Row */}
              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={restartQuiz}
                  className="btn-gold font-display font-900 text-xs sm:text-sm px-6 py-2.5 rounded-full flex items-center gap-2 shadow-lg cursor-pointer hover:scale-105 transition"
                >
                  <span>🔁</span>
                  <span>Retry District</span>
                </button>
                <button
                  onClick={() => onFinish(worldIndex, 0)}
                  className="bg-[#1c0d3a] hover:bg-[#2e175c] border border-purple-400/40 text-slate-200 font-display font-900 text-xs sm:text-sm px-5 py-2.5 rounded-full flex items-center gap-2 shadow-md cursor-pointer transition"
                >
                  <span>🚪</span>
                  <span>Back to Worlds</span>
                </button>
              </div>
            </div>
          ) : (
            /* Active Question Renderer */
            <QuestionRenderer
              qData={qData}
              selectedIdx={selectedIdx}
              onSelectOption={handleOptionClick}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// Named alias matching reference
export const PracticeQuiz = PlayPhase;
