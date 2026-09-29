import React, { useState } from 'react';
import { AngleVisual } from '../shared/AngleVisual.jsx';

/**
 * QuestionRenderer Component
 * Displays the diagram, prompt, 4 options in 2x2 grid, and hint buttons.
 */
export function QuestionRenderer({
  qData,
  selectedIdx,
  onSelectOption,
  disabled = false,
  showHints = true
}) {
  const [hintLevel, setHintLevel] = useState(0);

  if (!qData) return null;

  const handleUseHint = () => {
    if (hintLevel < 2) {
      setHintLevel(l => l + 1);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-2.5 sm:gap-3 flex-1 min-h-0">
      {/* Inner Dark Question Box with Gold Rule Pill Badge */}
      <div className="w-full bg-[#0c0520] border-2 border-purple-400/30 rounded-2xl p-2 sm:p-3 flex flex-col items-center relative shadow-inner">
        {/* Rule Pill Badge on Top Edge */}
        <div className="bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-display font-900 text-[11px] sm:text-xs px-3.5 py-0.5 rounded-full shadow-[0_0_18px_rgba(250,204,21,0.7)] absolute -top-3 tracking-wider uppercase">
          ✦ {qData.ruleTag || 'ANGLE RULE'}
        </div>

        {/* SVG Visual Diagram */}
        <div className="my-1 shrink-0 flex items-center justify-center">
          <AngleVisual
            type={qData.visual || 'single'}
            data={{ ...(qData.visualData || {}), size: 165 }}
            compact={true}
          />
        </div>

        {/* Question Text */}
        <p className="font-display font-900 text-white text-base sm:text-lg md:text-xl max-w-2xl text-center leading-snug mt-1">
          {qData.questionText}
        </p>

        {/* Hints Display */}
        {hintLevel >= 1 && (
          <div className="w-full max-w-xl bg-amber-950/70 border border-amber-400/50 rounded-xl p-2 mt-1.5 text-xs sm:text-sm text-amber-200 font-bold text-left fade-in-up">
            <span className="text-amber-400 font-black block">💡 Hint 1:</span>
            {qData.hint1}
          </div>
        )}
        {hintLevel >= 2 && (
          <div className="w-full max-w-xl bg-cyan-950/70 border border-cyan-400/50 rounded-xl p-2 mt-1 text-xs sm:text-sm text-cyan-200 font-bold text-left fade-in-up">
            <span className="text-cyan-400 font-black block">🔍 Hint 2 (Step):</span>
            {qData.hint2}
          </div>
        )}

        {/* Hint Trigger Button */}
        {showHints && hintLevel < 2 && (
          <button
            onClick={handleUseHint}
            className="mt-1 text-xs sm:text-sm font-bold text-amber-300/90 hover:text-amber-300 underline cursor-pointer flex items-center gap-1"
          >
            <span>💡</span>
            <span>{hintLevel === 0 ? 'Need a hint?' : 'Show arithmetic step'}</span>
          </button>
        )}
      </div>

      {/* 4 Option Buttons (2x2 Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full mt-1 shrink-0">
        {qData.options.map((opt, idx) => {
          let btnStyle = "bg-[#14082e]/95 border-2 border-purple-400/30 text-white hover:border-cyan-400 hover:bg-[#1f0f45]";
          if (selectedIdx != null) {
            if (idx === qData.correctIndex) {
              btnStyle = "bg-emerald-600 text-white border-2 border-emerald-300 font-900 shadow-[0_0_20px_rgba(52,211,153,0.65)] scale-[1.02]";
            } else if (idx === selectedIdx) {
              btnStyle = "bg-rose-600 text-white border-2 border-rose-300 font-900 animate-shake";
            } else {
              btnStyle = "bg-[#100724]/40 border-2 border-white/10 text-slate-400 opacity-40";
            }
          }

          return (
            <button
              key={idx}
              disabled={disabled || selectedIdx != null}
              onClick={() => onSelectOption(idx)}
              className={`py-2.5 sm:py-3.5 px-3 sm:px-4 rounded-xl font-display font-900 text-sm sm:text-base md:text-lg transition-all duration-200 cursor-pointer text-center shadow-md ${btnStyle}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
