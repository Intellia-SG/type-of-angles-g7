import React from 'react';

/**
 * FeedbackOverlay Component
 */
export function FeedbackOverlay({ state, onClose }) {
  if (!state) return null;

  const isCorrect = state.type === 'correct';

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 fade-in-up">
      <div
        className={`w-88 sm:w-[440px] rounded-3xl p-7 sm:p-8 shadow-2xl flex flex-col items-center text-center border-4 border-white/20 scale-105 transition-all duration-300 ${
          isCorrect
            ? 'bg-gradient-to-b from-emerald-500 via-green-600 to-emerald-700 text-white shadow-[0_0_50px_rgba(52,211,153,0.7)]'
            : 'bg-gradient-to-b from-rose-500 via-red-600 to-rose-700 text-white shadow-[0_0_50px_rgba(244,63,94,0.7)]'
        }`}
      >
        <span className="text-7xl sm:text-8xl mb-3 drop-shadow-lg animate-bounce">
          {isCorrect ? '🎉' : '📐'}
        </span>

        <h3 className="font-display font-900 text-3xl sm:text-4xl text-white mb-2 leading-tight">
          {state.title || (isCorrect ? 'Correct! 🎉' : 'Not Quite!')}
        </h3>

        <p className="font-extrabold text-base sm:text-lg text-slate-100 leading-relaxed max-w-sm">
          {state.text}
        </p>

        {state.showButton && (
          <button
            onClick={onClose}
            className="mt-5 btn-gold font-display font-900 text-sm px-6 py-2 rounded-full cursor-pointer shadow-lg"
          >
            Continue →
          </button>
        )}
      </div>
    </div>
  );
}
