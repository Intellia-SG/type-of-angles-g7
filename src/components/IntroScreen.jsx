import React from 'react';
import { FloatingSymbols } from './shared/FloatingNumbers.jsx';

/**
 * IntroScreen (IntroModal) Component
 */
export function IntroScreen({ onBegin }) {
  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      {/* Main Intro Content Card */}
      <div className="relative w-full max-w-4xl max-h-[96vh] flex flex-col items-center text-center fade-in-up z-20 my-auto justify-between overflow-hidden">
        {/* Pill Badge */}
        <div className="bg-[#1c0d38] border-2 border-amber-400/50 text-amber-300 text-xs sm:text-sm font-black px-4 sm:px-5 py-1 rounded-full shadow-lg mb-1 tracking-wide shrink-0">
          ✨ Singapore MOE Curriculum · Grades 5 – 7 Geometry
        </div>

        {/* Title */}
        <h1 className="font-display font-900 text-2xl sm:text-4xl md:text-5xl text-white text-center leading-tight tracking-tight mb-1 shrink-0 px-2">
          AngleQuest ·{" "}
          <span className="text-[#facc15] font-900 drop-shadow-[0_0_24px_rgba(250,204,21,0.65)]">
            Types of Angles
          </span>
        </h1>

        {/* Mascot Avatar & Speech Pill */}
        <div className="flex items-center gap-2.5 mb-1.5 shrink-0">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-tr from-cyan-500 to-amber-400 p-0.5 shadow-[0_0_18px_rgba(56,189,248,0.8)] flex items-center justify-center text-xl sm:text-2xl shrink-0">
            🤖
          </div>
          <div className="bg-white rounded-full px-4 sm:px-6 py-1 text-[#0c031d] font-display font-900 text-xs sm:text-sm md:text-base shadow-lg">
            Ready to engineer the skyline? 📐✨
          </div>
        </div>

        {/* Subtitle text */}
        <p className="text-slate-100 text-xs sm:text-sm md:text-base max-w-2xl text-center leading-relaxed mb-2 font-bold drop-shadow-sm shrink-0 px-3">
          Join Priya, Rayyan, and Vertex the Robot at Skyline Studio to identify, measure, and calculate angles across bridges, cable hubs, and roof beams!
        </p>

        {/* YOUR LEARNING JOURNEY Flow Card */}
        <div className="w-full max-w-2xl bg-[#14082c]/95 border-2 border-purple-400/40 rounded-2xl p-2.5 sm:p-3.5 shadow-2xl backdrop-blur-md flex flex-col items-center mb-2 shrink-0">
          <p className="text-[#facc15] text-xs sm:text-sm font-display font-900 tracking-wider text-center mb-2">
            YOUR 5-PHASE SKYLINE JOURNEY
          </p>

          {/* Top Row: Wonder -> Story -> Simulate */}
          <div className="flex items-center justify-center gap-2 sm:gap-6 w-full mb-2">
            {/* Wonder */}
            <div className="flex flex-col items-center text-center">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-purple-400 bg-purple-950/90 text-purple-200 flex items-center justify-center text-base sm:text-lg shadow-[0_0_14px_rgba(192,132,252,0.65)] mb-0.5">
                🔍
              </div>
              <p className="font-display font-900 text-white text-xs sm:text-sm leading-tight">Wonder</p>
              <p className="text-slate-300 text-[10px] sm:text-xs font-bold">Failed ramp mystery</p>
            </div>
            <span className="text-amber-400 font-black text-sm sm:text-lg mb-2">→</span>

            {/* Story */}
            <div className="flex flex-col items-center text-center">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-amber-400 bg-amber-950/90 text-amber-200 flex items-center justify-center text-base sm:text-lg shadow-[0_0_14px_rgba(251,191,36,0.65)] mb-0.5">
                📖
              </div>
              <p className="font-display font-900 text-white text-xs sm:text-sm leading-tight">Story</p>
              <p className="text-slate-300 text-[10px] sm:text-xs font-bold">Skyline secrets</p>
            </div>
            <span className="text-amber-400 font-black text-sm sm:text-lg mb-2">→</span>

            {/* Simulate */}
            <div className="flex flex-col items-center text-center">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-teal-400 bg-teal-950/90 text-teal-200 flex items-center justify-center text-base sm:text-lg shadow-[0_0_14px_rgba(45,212,191,0.65)] mb-0.5">
                🧪
              </div>
              <p className="font-display font-900 text-white text-xs sm:text-sm leading-tight">Simulate</p>
              <p className="text-slate-300 text-[10px] sm:text-xs font-bold">4 Interactive labs</p>
            </div>
          </div>

          {/* Bottom Row: Practice -> Reflect */}
          <div className="flex items-center justify-center gap-4 sm:gap-10 w-full">
            {/* Practice */}
            <div className="flex flex-col items-center text-center">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-emerald-400 bg-emerald-950/90 text-emerald-200 flex items-center justify-center text-base sm:text-lg shadow-[0_0_14px_rgba(52,211,153,0.65)] mb-0.5">
                🎮
              </div>
              <p className="font-display font-900 text-white text-xs sm:text-sm leading-tight">Practice</p>
              <p className="text-slate-300 text-[10px] sm:text-xs font-bold">10 Game Worlds</p>
            </div>
            <span className="text-amber-400 font-black text-sm sm:text-lg mb-2">→</span>

            {/* Reflect */}
            <div className="flex flex-col items-center text-center">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-indigo-400 bg-indigo-950/90 text-indigo-200 flex items-center justify-center text-base sm:text-lg shadow-[0_0_14px_rgba(129,140,248,0.65)] mb-0.5">
                📝
              </div>
              <p className="font-display font-900 text-white text-xs sm:text-sm leading-tight">Reflect</p>
              <p className="text-slate-300 text-[10px] sm:text-xs font-bold">Recap & certify</p>
            </div>
          </div>
        </div>

        {/* Begin Button */}
        <button
          onClick={onBegin}
          className="btn-gold text-base sm:text-lg md:text-xl font-900 py-2.5 sm:py-3 px-8 sm:px-12 mb-2 shadow-[0_0_28px_rgba(250,204,21,0.75)] hover:scale-105 transition cursor-pointer shrink-0"
        >
          🚀 Enter Skyline Studio!
        </button>

        {/* 3 Bottom Feature Cards */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-2xl shrink-0">
          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center text-center w-full hover:border-purple-300 transition">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-500/30 text-blue-300 flex items-center justify-center text-base sm:text-lg mb-0.5 font-bold">
              📐
            </div>
            <span className="font-display font-900 text-white text-xs sm:text-sm">5 Angle Families</span>
            <span className="text-slate-300 text-[10px] sm:text-xs font-bold">Acute to Reflex</span>
          </div>

          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center text-center w-full hover:border-purple-300 transition">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-rose-500/30 text-rose-300 flex items-center justify-center text-base sm:text-lg mb-0.5 font-bold">
              🧪
            </div>
            <span className="font-display font-900 text-white text-xs sm:text-sm">4 Interactive Labs</span>
            <span className="text-slate-300 text-[10px] sm:text-xs font-bold">Protractor & Hubs</span>
          </div>

          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-xl p-2 sm:p-2.5 flex flex-col items-center justify-center text-center w-full hover:border-purple-300 transition">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-500/30 text-amber-300 flex items-center justify-center text-base sm:text-lg mb-0.5 font-bold">
              🏆
            </div>
            <span className="font-display font-900 text-white text-xs sm:text-sm">10 Skyline Worlds</span>
            <span className="text-slate-300 text-[10px] sm:text-xs font-bold">Bosses & 8 Badges</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Named alias matching reference
export const IntroModal = IntroScreen;
