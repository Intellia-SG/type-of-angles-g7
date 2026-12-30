import React, { useEffect } from 'react';
import { FloatingSymbols } from '../shared/FloatingNumbers.jsx';
import { narrate, stopNarration } from '../../utils/audio.js';
import { wonderNarration } from '../../utils/narration.js';

export function WonderPhase({ muted, onNext }) {
  useEffect(() => {
    if (!muted) {
      narrate(wonderNarration(), true);
    }
    return () => stopNarration();
  }, [muted]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-6 border-2 border-purple-400/40 rounded-3xl shadow-2xl bg-[#160b38]/95 max-h-[calc(100dvh-var(--header-h,56px)-14px)] overflow-y-auto overflow-x-hidden justify-between">
        {/* Glowing Phase Band */}
        <div className="phase-band phase-band--wonder shrink-0" />

        <div className="w-full flex items-center justify-between mb-1 shrink-0">
          <div className="w-16 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl">🔍</span>
            <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
              Phase 1: Wonder & Curiosity
            </span>
          </div>
          <button
            onClick={() => !muted && narrate(wonderNarration(), true)}
            disabled={muted}
            title="Replay Alice Narration"
            className="px-2.5 py-0.5 rounded-full bg-purple-900/70 hover:bg-purple-800 border border-purple-400/40 text-xs font-extrabold text-purple-100 cursor-pointer disabled:opacity-40"
          >
            🔊 Alice
          </button>
        </div>

        <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-purple-100 mb-1.5 max-w-2xl shrink-0">
          Welcome to Skyline Studio! Why Did the Skate Ramp Fail Inspection?
        </h2>

        {/* Feature Visual Box */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-2.5 sm:p-3 mb-2 flex flex-col items-center shadow-xl shrink-0">
          <div className="w-full grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center mb-1.5">
            {/* Story 1 Artwork Preview */}
            <div className="sm:col-span-5 h-28 sm:h-32 rounded-xl overflow-hidden border border-white/15 bg-black/40">
              <img
                src="/assets/story/story_1.png"
                alt="Priya, Rayyan, and Vertex inspecting the failed skatepark ramp blueprint"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Side-by-Side Ramp Angle Comparison */}
            <div className="sm:col-span-7 flex items-center justify-around py-2.5 px-3 bg-[#100724]/85 rounded-xl border border-white/10 h-full">
              <div className="flex flex-col items-center">
                <span className="text-rose-400 font-display font-black text-3xl sm:text-4xl">58°</span>
                <span className="text-[11px] font-black text-rose-300 uppercase">Measured Angle</span>
                <span className="text-[10px] text-slate-300 font-bold">(Too Steep!)</span>
              </div>
              <div className="text-xl sm:text-2xl text-amber-400 font-black">vs</div>
              <div className="flex flex-col items-center">
                <span className="text-emerald-400 font-display font-black text-3xl sm:text-4xl">45°</span>
                <span className="text-[11px] font-black text-emerald-300 uppercase">Safety Code</span>
                <span className="text-[10px] text-slate-300 font-bold">(Target Safe!)</span>
              </div>
            </div>
          </div>

          <p className="text-slate-200 text-xs sm:text-sm max-w-xl leading-relaxed font-semibold">
            The ramp's angle was measured at <span className="text-rose-300 font-black">58°</span>, but safety code requires <span className="text-emerald-300 font-black">45°</span>. Priya, Rayyan, and Vertex must read and calculate angles across the skyline to certify it!
          </p>
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-2.5 bg-[#14082c]/90 border border-cyan-500/40 rounded-2xl px-3.5 py-1.5 mb-2.5 shrink-0 max-w-xl shadow-md">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/30 text-cyan-200 flex items-center justify-center font-bold text-base shrink-0">
            🤖
          </div>
          <p className="text-slate-100 text-xs sm:text-sm font-bold text-left leading-snug">
            "What if every structure in this city is secretly made of angles, and we just need to learn how to read them?"
          </p>
        </div>

        <button
          onClick={onNext}
          className="btn-gold text-xs sm:text-sm md:text-base font-black px-8 py-2.5 rounded-full flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition shrink-0"
        >
          <span>Discover the 3 Story Sections</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
