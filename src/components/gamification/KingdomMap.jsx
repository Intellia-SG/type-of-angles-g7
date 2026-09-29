import React from 'react';
import { FloatingSymbols } from '../shared/FloatingNumbers.jsx';
import { WORLDS } from '../../config/worlds.config.js';

export function KingdomMap({
  worldResults = [],
  unlockedBadges = [],
  onPlayWorld,
  onFightBoss,
  onGoReflect
}) {
  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const allWorldsCompleted = worldResults.length === 10 && worldResults.every(r => r != null && r > 0);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-5xl max-h-[94vh] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-4 px-5 sm:px-7 overflow-hidden">
        {/* Phase Band */}
        <div className="phase-band phase-band--play mb-2 shrink-0" />

        {/* Top Title & Stars Summary */}
        <div className="w-full flex items-center justify-between mb-3 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl">🎮</span>
            <div className="text-left">
              <h2 className="text-section-heading text-emerald-200 text-2xl sm:text-3xl font-900">
                Skyline Studio Worlds
              </h2>
              <span className="text-sm sm:text-base font-extrabold text-emerald-300">
                10 Themed Districts · Score ≥ 5/10 to Unlock Next District
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Stars Summary */}
            <div className="bg-[#14082c]/90 border-2 border-emerald-400/40 rounded-full px-5 py-2 flex items-center gap-2 shadow-lg">
              <span className="text-amber-400 text-lg">⭐</span>
              <span className="font-display font-900 text-white text-base sm:text-lg">
                {totalStars} / 30
              </span>
            </div>

            {/* Reflect Shortcut Button when eligible */}
            {allWorldsCompleted && (
              <button
                onClick={onGoReflect}
                className="btn-gold text-sm sm:text-base font-900 px-6 py-2.5 shadow-lg cursor-pointer animate-bounce"
              >
                Go to Reflect 📝
              </button>
            )}
          </div>
        </div>

        {/* 10 Worlds Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3.5 w-full my-auto flex-1 min-h-0 overflow-y-auto p-1">
          {WORLDS.map((w, idx) => {
            const isUnlocked = idx === 0 || (worldResults[idx - 1] != null && worldResults[idx - 1] > 0);
            const stars = worldResults[idx];

            return (
              <div
                key={w.id}
                className={`p-3 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all duration-200 min-h-[148px] sm:min-h-[168px] ${
                  isUnlocked
                    ? 'bg-[#14082c]/95 border-emerald-400/50 hover:border-emerald-300 shadow-xl'
                    : 'bg-[#100724]/50 border-white/10 opacity-60 cursor-not-allowed'
                }`}
              >
                {/* Top Badge: World Number & Range */}
                <div className="w-full flex items-center justify-between text-xs sm:text-sm font-black text-slate-200">
                  <span className="bg-white/15 px-2 py-0.5 rounded-md font-black">W{idx + 1}</span>
                  <span className="text-emerald-300 font-mono font-black">{w.range}</span>
                </div>

                {/* World Icon */}
                <span className="text-3xl sm:text-4xl my-1 drop-shadow-md">
                  {isUnlocked ? w.emoji : '🔒'}
                </span>

                {/* World Name */}
                <span className="font-display font-900 text-white text-sm sm:text-base leading-snug line-clamp-1 my-0.5">
                  {w.name}
                </span>

                {/* Action Row: Play Quiz / Boss */}
                <div className="mt-1 w-full flex items-center justify-center">
                  {isUnlocked ? (
                    stars != null && stars > 0 ? (
                      <div className="w-full flex items-center gap-1.5">
                        <button
                          onClick={() => onPlayWorld(idx)}
                          title="Replay District Quiz"
                          className="flex-1 py-2 px-2.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-display font-black text-xs sm:text-sm shadow-md transition hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer"
                        >
                          {"★".repeat(stars)}{"☆".repeat(3 - stars)}
                        </button>
                        <button
                          onClick={() => onFightBoss(w)}
                          title={`Challenge Boss: ${w.boss.name}`}
                          className="py-2 px-3 rounded-full bg-purple-900/90 hover:bg-purple-800 border border-purple-400/50 text-amber-300 font-display font-black text-xs sm:text-sm shadow-md transition hover:scale-105 active:scale-95 flex items-center justify-center gap-1 cursor-pointer shrink-0"
                        >
                          <span>⚔️</span>
                          <span className="text-xs font-black">Boss</span>
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => onPlayWorld(idx)}
                        className="w-full py-2 px-4 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-display font-black text-xs sm:text-sm tracking-wide shadow-md transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer hover:scale-[1.03] active:scale-95 whitespace-nowrap"
                      >
                        <span>Play →</span>
                      </button>
                    )
                  ) : (
                    <span className="text-slate-200 text-xs sm:text-sm font-black py-1">
                      Need 5/10 in W{idx}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Named alias matching reference
export const PracticeWorldSelect = KingdomMap;
