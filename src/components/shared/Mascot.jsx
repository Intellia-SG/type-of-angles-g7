import React from 'react';
import { CHARACTERS } from '../../config/characters.config.js';

/**
 * Vertex the Robot Mascot Component
 */
export function Mascot({ message, emotion = 'neutral', size = 'md', className = '' }) {
  const mascot = CHARACTERS.mascot;

  const sizeClasses = {
    sm: 'w-8 h-8 text-lg',
    md: 'w-12 h-12 text-2xl',
    lg: 'w-16 h-16 text-3xl'
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Robot Avatar Container */}
      <div
        className={`${sizeClasses[size]} rounded-2xl bg-gradient-to-tr from-cyan-600 via-sky-500 to-indigo-600 p-0.5 shadow-[0_0_20px_rgba(56,189,248,0.6)] flex items-center justify-center shrink-0 border border-white/30`}
      >
        <span className="animate-pulse">🤖</span>
      </div>

      {/* Speech / Thinking Bubble */}
      {message && (
        <div className="bg-[#14082c]/90 border border-cyan-400/40 rounded-2xl px-5 py-2.5 shadow-xl backdrop-blur-md flex-1 text-left">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-display font-900 text-xs text-cyan-300 uppercase tracking-wider">
              {mascot.name} · {mascot.role}
            </span>
            <span className="text-xs">📐</span>
          </div>
          <p className="text-slate-100 text-xs sm:text-sm font-bold leading-snug">
            {message}
          </p>
        </div>
      )}
    </div>
  );
}
