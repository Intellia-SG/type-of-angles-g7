import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { FloatingSymbols } from '../shared/FloatingNumbers.jsx';
import { narrate, stopNarration } from '../../utils/audio.js';
import {
  reflectNarration,
  reflectCompleteNarration
} from '../../utils/narration.js';
import { WORLDS } from '../../config/worlds.config.js';

const RECAP_QUESTIONS = [
  {
    id: 1,
    q: "Two lines cross. One of the four angles formed is 65°. What is the angle directly opposite it?",
    options: ['65°', '115°', '25°', '295°'],
    correct: '65°',
    explanation: 'Vertically opposite angles formed by intersecting lines are always identical in measure!'
  },
  {
    id: 2,
    q: "A straight beam is split into two angles. One is 118°. What is the other?",
    options: ['62°', '72°', '118°', '242°'],
    correct: '62°',
    explanation: 'Angles on a straight line always add up to 180°: 180° − 118° = 62°.'
  },
  {
    id: 3,
    q: "Which of these is a reflex angle?",
    options: ['210°', '89°', '90°', '175°'],
    correct: '210°',
    explanation: 'A reflex angle is strictly greater than 180° and less than 360°. 210° is reflex!'
  }
];

export function ReflectPhase({
  xp = 0,
  stars = 0,
  bestStreak = 0,
  worldResults = [],
  muted,
  onComplete
}) {
  const [recapIdx, setRecapIdx] = useState(0);
  const [recapAnswers, setRecapAnswers] = useState({});
  const [recapSubmitted, setRecapSubmitted] = useState(false);
  const [reflectionText, setReflectionText] = useState('');
  const minLength = 10;

  useEffect(() => {
    narrate(reflectNarration(), !muted);
    return () => stopNarration();
  }, [muted]);

  const currentRecap = RECAP_QUESTIONS[recapIdx];

  const handleSelectRecap = (ans) => {
    setRecapAnswers(prev => ({ ...prev, [recapIdx]: ans }));
  };

  const nextRecap = () => {
    if (recapIdx < RECAP_QUESTIONS.length - 1) {
      setRecapIdx(i => i + 1);
    } else {
      setRecapSubmitted(true);
    }
  };

  const prevRecap = () => {
    if (recapIdx > 0) setRecapIdx(i => i - 1);
  };

  const handleSubmitLesson = () => {
    narrate(reflectCompleteNarration(), !muted);
    try {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
    } catch (e) {}
    onComplete();
  };

  const charCount = reflectionText.trim().length;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      {/* Main Glass Card Frame */}
      <div className="w-full max-w-4xl max-h-[94vh] bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl p-5 sm:p-7 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Glowing Accent Line */}
        <div className="w-24 h-2 bg-purple-400 rounded-full mb-2.5 shadow-[0_0_18px_rgba(168,85,247,0.85)] shrink-0" />

        {/* Main Title */}
        <h2 className="font-display font-900 text-2xl sm:text-3xl text-white mb-3 flex items-center gap-2 shrink-0">
          <span className="text-3xl sm:text-4xl">🏆</span>
          <span>Reflect & Skyline Certification</span>
        </h2>

        {/* Phase Sub-step: 3 Conceptual Recap Questions */}
        {!recapSubmitted ? (
          <div className="w-full flex flex-col items-center gap-3 my-auto flex-1 min-h-0 justify-center">
            <div className="w-full flex items-center justify-between text-xs font-bold text-slate-300">
              <span className="text-amber-300 uppercase tracking-wide">
                ✦ Conceptual Recap Quiz ({recapIdx + 1} of 3)
              </span>
              <span>Question {recapIdx + 1} / 3</span>
            </div>

            {/* Recap Question Box */}
            <div className="w-full bg-[#0c0422] border-2 border-purple-400/40 rounded-2xl p-5 flex flex-col items-center shadow-inner">
              <p className="font-display font-900 text-white text-lg sm:text-xl text-center mb-4">
                {currentRecap.q}
              </p>

              {/* Options */}
              <div className="grid grid-cols-2 gap-3 w-full max-w-lg">
                {currentRecap.options.map((opt) => {
                  const isSelected = recapAnswers[recapIdx] === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelectRecap(opt)}
                      className={`py-3 px-4 rounded-xl font-display font-bold text-base transition cursor-pointer border ${
                        isSelected
                          ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md font-900'
                          : 'bg-[#180a36] hover:bg-[#251052] text-slate-200 border-white/15'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recap Step Footer */}
            <div className="flex items-center justify-between w-full max-w-lg mt-2">
              <button
                disabled={recapIdx === 0}
                onClick={prevRecap}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                ← Previous
              </button>

              <button
                disabled={!recapAnswers[recapIdx]}
                onClick={nextRecap}
                className="btn-gold text-xs sm:text-sm px-6 py-2 rounded-full font-black shadow-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {recapIdx < RECAP_QUESTIONS.length - 1 ? 'Next Question →' : 'View Scorecard 📊'}
              </button>
            </div>
          </div>
        ) : (
          /* Scorecard & Reflection Section */
          <div className="w-full flex flex-col items-center overflow-y-auto flex-1 min-h-0 py-1">
            {/* Top 3 Score Cards (Total XP | Stars | Best Streak) */}
            <div className="grid grid-cols-3 gap-3 w-full mb-3 shrink-0">
              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 sm:p-4 flex flex-col items-center text-center shadow-lg">
                <span className="text-2xl mb-0.5">✨</span>
                <span className="font-display font-900 text-2xl sm:text-3xl text-amber-400">
                  {xp}
                </span>
                <span className="text-xs font-900 text-slate-200">Total XP</span>
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 sm:p-4 flex flex-col items-center text-center shadow-lg">
                <span className="text-2xl mb-0.5">⭐</span>
                <span className="font-display font-900 text-2xl sm:text-3xl text-amber-400">
                  {stars} / 30
                </span>
                <span className="text-xs font-900 text-slate-200">Stars Earned</span>
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-3 sm:p-4 flex flex-col items-center text-center shadow-lg">
                <span className="text-2xl mb-0.5">🔥</span>
                <span className="font-display font-900 text-2xl sm:text-3xl text-amber-400">
                  {bestStreak}
                </span>
                <span className="text-xs font-900 text-slate-200">Best Streak</span>
              </div>
            </div>

            {/* WORLD RESULTS Grid */}
            <div className="w-full flex flex-col items-center mb-3 shrink-0">
              <span className="text-xs font-900 text-amber-400 tracking-wider uppercase mb-1.5">
                DISTRICT STARS GRID
              </span>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 w-full">
                {WORLDS.map((w, idx) => {
                  const res = worldResults[idx];
                  return (
                    <div
                      key={w.id}
                      className="bg-[#1a0e42]/80 border border-purple-400/30 rounded-xl p-1.5 flex flex-col items-center justify-between text-center min-h-[50px] shadow-sm"
                    >
                      <span className="text-[10px] font-black text-slate-300">W{idx + 1}</span>
                      <span className="text-xs font-900 text-amber-400">
                        {res != null && res > 0 ? `${res}★` : '—'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Reflection Prompt with Vertex Avatar */}
            <div className="w-full flex items-start gap-3 mb-3 shrink-0">
              <div className="w-12 h-12 rounded-full bg-[#1e0e4a] border-2 border-cyan-400 flex items-center justify-center text-2xl shadow-lg shrink-0 mt-0.5">
                🤖
              </div>

              <div className="flex-1 flex flex-col text-left">
                <h3 className="font-display font-900 text-sm sm:text-base text-white mb-1.5 leading-snug">
                  Explain to Vertex: How can you tell a reflex angle from an obtuse angle just by looking at it?
                </h3>

                <div className="w-full bg-[#0e0626] border-2 border-purple-400/40 rounded-2xl p-3 flex flex-col relative shadow-inner">
                  <textarea
                    rows="2"
                    value={reflectionText}
                    onChange={e => setReflectionText(e.target.value)}
                    placeholder="Dear Vertex, an obtuse angle spreads wide up to 180°, but a reflex angle bends backwards past a straight line..."
                    className="w-full bg-transparent text-sm font-extrabold text-white placeholder-slate-400 outline-none resize-none font-sans"
                  />
                  <div className="text-[11px] font-black text-slate-400 text-right mt-1">
                    {charCount} / {minLength} min chars
                  </div>
                </div>
              </div>
            </div>

            {/* Complete Lesson Button */}
            <button
              disabled={charCount < minLength}
              onClick={handleSubmitLesson}
              className="btn-gold font-display font-900 text-base sm:text-lg px-8 py-2.5 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.65)] hover:scale-105 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              Complete AngleQuest! 🎉
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * CelebrationScreen Component
 */
export function CelebrationScreen({ xp, stars, muted, onRestart }) {
  useEffect(() => {
    try {
      confetti({ particleCount: 160, spread: 90, origin: { y: 0.5 } });
    } catch (e) {}
  }, []);

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden select-none z-20 bg-[#0c0424]">
      <FloatingSymbols />

      <div className="w-full max-w-md glass-card flex flex-col items-center text-center fade-in-up z-30 my-auto py-6 px-6">
        <span className="text-5xl mb-2 animate-bounce">🎓🏗️</span>

        <div className="bg-[#1c0d38] border border-amber-400/40 text-amber-300 text-xs font-bold px-4 py-1 rounded-full mb-2">
          Secondary 1 Geometry Mastered!
        </div>

        <h1 className="font-display font-900 text-2xl sm:text-3xl text-white mb-2">
          AngleQuest Complete!
        </h1>

        <p className="text-slate-100 text-sm sm:text-base mb-4 leading-relaxed font-bold">
          Congratulations! You've mastered acute, right, obtuse, straight, and reflex angles, protractor measuring, and angle relationships across Skyline Studio!
        </p>

        <div className="w-full bg-[#14082c] border border-white/10 rounded-2xl p-4 flex justify-around items-center mb-5">
          <div className="flex flex-col items-center">
            <span className="text-amber-400 font-display font-900 text-2xl">{xp} XP</span>
            <span className="text-slate-200 text-xs font-black">Total Score</span>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div className="flex flex-col items-center">
            <span className="text-amber-300 font-display font-900 text-2xl">{stars} ⭐</span>
            <span className="text-slate-200 text-xs font-black">Stars Earned</span>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div className="flex flex-col items-center">
            <span className="text-cyan-300 font-display font-900 text-base">Certified</span>
            <span className="text-slate-200 text-xs font-black">Chief Engineer</span>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="btn-gold text-sm px-8 py-2.5 font-900 cursor-pointer shadow-lg hover:scale-105"
        >
          🔄 Play AngleQuest Again
        </button>
      </div>
    </div>
  );
}
