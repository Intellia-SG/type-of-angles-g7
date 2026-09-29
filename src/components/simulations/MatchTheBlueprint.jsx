import React, { useState } from 'react';
import { AngleVisual } from '../shared/AngleVisual.jsx';
import { polarToCartesian, describeArc } from '../../utils/angleMath.js';

const TARGET_ROUNDS = [
  { round: 1, target: 45, label: 'Acute Roof Strut (45°)', type: 'acute' },
  { round: 2, target: 130, label: 'Obtuse Truss Support (130°)', type: 'obtuse' },
  { round: 3, target: 240, label: 'Reflex Anchor Cable (240°)', type: 'reflex' }
];

export function MatchTheBlueprint({ onComplete }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [userAngle, setUserAngle] = useState(90);
  const [roundsCompleted, setRoundsCompleted] = useState([false, false, false]);
  const [isStationDone, setIsStationDone] = useState(false);

  const currentRound = TARGET_ROUNDS[roundIdx];
  const diff = Math.abs(userAngle - currentRound.target);
  const isMatch = diff <= 2;

  const updateAngle = (val) => {
    setUserAngle(Math.max(1, Math.min(359, val)));
  };

  const handleConfirmMatch = () => {
    if (!isMatch) return;

    const nextCompleted = [...roundsCompleted];
    nextCompleted[roundIdx] = true;
    setRoundsCompleted(nextCompleted);

    if (roundIdx < TARGET_ROUNDS.length - 1) {
      setRoundIdx(roundIdx + 1);
      setUserAngle(roundIdx === 0 ? 80 : 180);
    } else {
      setIsStationDone(true);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-3 text-center select-none">
      {/* Top Header */}
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-center gap-2">
          <span className="text-xl sm:text-2xl">📐</span>
          <span className="text-amber-400 font-display font-900 text-base sm:text-lg uppercase tracking-wider">
            Blueprint Round {roundIdx + 1} of 3: {currentRound.label}
          </span>
        </div>
        <p className="text-slate-100 text-sm sm:text-base font-bold">
          Adjust the ray to match the ghosted blueprint target within ±2°!
        </p>
      </div>

      {/* SVG Canvas with Live Ray + Target Ghost Overlay */}
      <div className="bg-[#0e0624] border-2 border-purple-400/30 rounded-3xl p-2 sm:p-2.5 shadow-inner relative flex items-center justify-center">
        <div className="relative">
          <AngleVisual
            type="single"
            data={{ deg: userAngle, label: `${Math.round(userAngle)}°`, size: 280 }}
            compact={false}
          />
          {/* Target Ghost Outline Overlay */}
          <svg
            className="absolute inset-0 pointer-events-none overflow-visible"
            width="280"
            height="280"
            viewBox="0 0 280 280"
          >
            {(() => {
              const cx = 140;
              const cy = 140;
              const r = 101;
              const pt = polarToCartesian(cx, cy, r, currentRound.target);
              return (
                <g>
                  {/* Ghost Target Ray */}
                  <line
                    x1={cx}
                    y1={cy}
                    x2={pt.x}
                    y2={pt.y}
                    stroke="#facc15"
                    strokeWidth="4"
                    strokeDasharray="6 4"
                    opacity="0.85"
                  />
                  <circle cx={pt.x} cy={pt.y} r="5" fill="#facc15" opacity="0.85" />
                  {/* Ghost Arc */}
                  <path
                    d={describeArc(cx, cy, 45, 0, currentRound.target)}
                    fill="none"
                    stroke="#facc15"
                    strokeWidth="3"
                    strokeDasharray="4 3"
                    opacity="0.75"
                  />
                </g>
              );
            })()}
          </svg>
        </div>
      </div>

      {/* Live Readout & Tolerance Meter */}
      <div className="w-full max-w-md flex flex-col items-center gap-2">
        <div className="flex items-center justify-between w-full px-4 text-xs font-bold text-slate-300">
          <span>Current: <strong className="text-white text-sm">{Math.round(userAngle)}°</strong></span>
          <span>
            {isMatch ? (
              <span className="text-emerald-400 font-extrabold">🎯 ON TARGET (±2°)!</span>
            ) : diff < 10 ? (
              <span className="text-amber-400 font-bold">🔥 Very Close! ({diff}° off)</span>
            ) : (
              <span className="text-rose-400">Keep Adjusting ({diff}° off)</span>
            )}
          </span>
          <span>Target: <strong className="text-amber-300 text-sm">{currentRound.target}°</strong></span>
        </div>

        {/* Tolerance Bar */}
        <div className="w-full h-2.5 bg-purple-950 rounded-full overflow-hidden border border-white/10">
          <div
            className={`h-full transition-all duration-200 ${
              isMatch ? 'bg-emerald-400' : diff < 15 ? 'bg-amber-400' : 'bg-rose-500'
            }`}
            style={{ width: `${Math.max(5, 100 - diff * 2)}%` }}
          />
        </div>

        {/* Slider & Step Controls */}
        <div className="w-full flex items-center gap-3">
          <span className="text-xs font-bold text-slate-400">0°</span>
          <input
            type="range"
            min="1"
            max="359"
            value={userAngle}
            onChange={(e) => updateAngle(Number(e.target.value))}
            className="flex-1 accent-amber-400 cursor-pointer h-2 bg-purple-900 rounded-lg outline-none"
            aria-label="Target angle matching slider"
          />
          <span className="text-xs font-bold text-slate-400">360°</span>
        </div>

        {/* Fine Stepper Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => updateAngle(userAngle - 5)}
            className="px-3.5 py-1.5 sm:py-2 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-purple-400/40 text-white font-black text-xs sm:text-sm cursor-pointer"
          >
            −5°
          </button>
          <button
            onClick={() => updateAngle(userAngle - 1)}
            className="px-3.5 py-1.5 sm:py-2 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-purple-400/40 text-white font-black text-xs sm:text-sm cursor-pointer"
          >
            −1°
          </button>
          <button
            disabled={!isMatch}
            onClick={handleConfirmMatch}
            className={`px-6 py-2 rounded-full font-display font-900 text-sm sm:text-base cursor-pointer shadow-lg transition ${
              isMatch
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 animate-pulse'
                : 'bg-white/10 text-slate-500 cursor-not-allowed'
            }`}
          >
            Lock In Target 🎯
          </button>
          <button
            onClick={() => updateAngle(userAngle + 1)}
            className="px-3.5 py-1.5 sm:py-2 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-purple-400/40 text-white font-black text-xs sm:text-sm cursor-pointer"
          >
            +1°
          </button>
          <button
            onClick={() => updateAngle(userAngle + 5)}
            className="px-3.5 py-1.5 sm:py-2 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-purple-400/40 text-white font-black text-xs sm:text-sm cursor-pointer"
          >
            +5°
          </button>
        </div>
      </div>

      {/* 3 Rounds Indicators */}
      <div className="flex items-center gap-3">
        {TARGET_ROUNDS.map((r, i) => (
          <div
            key={r.round}
            className={`px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-black flex items-center gap-1.5 ${
              roundsCompleted[i]
                ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300'
                : i === roundIdx
                ? 'bg-amber-950/80 border-amber-400 text-amber-200'
                : 'bg-[#14082c]/60 border-white/10 text-slate-400'
            }`}
          >
            <span>{roundsCompleted[i] ? '✓' : `R${i + 1}`}</span>
            <span>{r.target}°</span>
          </div>
        ))}
      </div>

      {/* Station Complete Banner */}
      {isStationDone && (
        <div className="w-full max-w-md bg-emerald-950/90 border-2 border-emerald-400 rounded-2xl p-4 flex flex-col items-center gap-2 shadow-2xl fade-in-up mt-1">
          <span className="text-3xl">🏆</span>
          <p className="font-display font-900 text-emerald-300 text-base">
            All 3 Blueprint Targets Matched!
          </p>
          <button
            onClick={onComplete}
            className="btn-gold text-sm font-900 px-6 py-2 rounded-full shadow-lg cursor-pointer"
          >
            Complete Station ✓
          </button>
        </div>
      )}
    </div>
  );
}
