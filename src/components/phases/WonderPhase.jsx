import React, { useEffect } from 'react';
import { FloatingSymbols } from '../shared/FloatingNumbers.jsx';
import { narrate, stopNarration } from '../../utils/audio.js';
import { wonderNarration } from '../../utils/narration.js';

export function WonderPhase({ muted, onNext }) {
  useEffect(() => {
    if (!muted) narrate(wonderNarration(), true);
    return () => stopNarration();
  }, [muted]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-2xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto">
        {/* Glowing Phase Band */}
        <div className="phase-band phase-band--wonder" />

        <div className="flex items-center gap-2 mb-2">
          <span className="text-3xl">🔍</span>
          <span className="text-purple-300 font-display font-900 text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder & Curiosity
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-display font-900 text-purple-100 mb-3 max-w-xl leading-tight">
          Why Did the Ramp Fail Inspection?
        </h2>

        {/* Feature Stat Box with Comparison */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-4 sm:p-6 mb-4 flex flex-col items-center shadow-xl">
          {/* Ramp Incline Comparison Graphic */}
          <div className="w-full max-w-md flex items-center justify-around mb-3 py-2 px-4 bg-[#100724]/80 rounded-xl border border-white/10">
            <div className="flex flex-col items-center">
              <span className="text-rose-400 font-display font-900 text-4xl sm:text-5xl">58°</span>
              <span className="text-xs sm:text-sm font-black text-rose-300 uppercase tracking-wide">Ramp Angle</span>
              <span className="text-xs text-slate-300 font-bold">(Too Steep!)</span>
            </div>

            <div className="text-2xl sm:text-3xl text-amber-400 font-black">vs</div>

            <div className="flex flex-col items-center">
              <span className="text-emerald-400 font-display font-900 text-4xl sm:text-5xl">45°</span>
              <span className="text-xs sm:text-sm font-black text-emerald-300 uppercase tracking-wide">Safety Limit</span>
              <span className="text-xs text-slate-300 font-bold">(City Code)</span>
            </div>
          </div>

          <p className="text-slate-100 max-w-lg text-base sm:text-lg font-bold leading-relaxed">
            A rooftop skater ramp at Skyline Studio was rejected by the city inspector because its incline "didn't look right," and nobody on the team could say <span className="text-amber-300 font-black">why in numbers</span> until Vertex measured its 58° angle against the city's 45° safety code!
          </p>
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-3 bg-[#14082c]/80 border border-cyan-400/40 rounded-2xl sm:rounded-full px-5 py-3 mb-5 max-w-xl">
          <div className="w-10 h-10 rounded-full bg-cyan-500/30 text-cyan-200 flex items-center justify-center font-bold text-xl shrink-0 border border-cyan-400/50">
            🤖
          </div>
          <p className="text-slate-100 text-sm sm:text-base font-bold text-left leading-snug">
            "What if every shape in this city is secretly made of angles — and we just haven't learned to read them yet?"
          </p>
        </div>

        <button onClick={onNext} className="btn-gold text-lg sm:text-xl font-900 py-3 px-8 flex items-center gap-2 cursor-pointer shadow-xl">
          <span>Explore the Story</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
