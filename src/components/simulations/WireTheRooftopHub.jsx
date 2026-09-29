import React, { useState } from 'react';

/**
 * Station 3: Wire the Rooftop Hub (Multi-Step / Composite Challenge)
 * Learning Objective 7: Multi-step reasoning combining straight lines,
 * vertically opposite angles, and angles around a point.
 */
export function WireTheRooftopHub({ onComplete }) {
  // Geometric targets
  const GIVEN_ANGLE = 65;
  const TARGET_X = 115; // 180 - 65 (straight line)
  const TARGET_Y = 65;  // vertically opposite to 65
  const TARGET_Z = 115; // straight line / point sum

  const [inputX, setInputX] = useState('');
  const [inputY, setInputY] = useState('');
  const [inputZ, setInputZ] = useState('');

  const solvedX = Number(inputX) === TARGET_X;
  const solvedY = Number(inputY) === TARGET_Y;
  const solvedZ = Number(inputZ) === TARGET_Z;

  const allSolved = solvedX && solvedY && solvedZ;

  return (
    <div className="w-full flex flex-col items-center gap-3 text-center select-none">
      {/* Top Header */}
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-center gap-2">
          <span className="text-xl sm:text-2xl">🏗️</span>
          <span className="text-amber-400 font-display font-900 text-base sm:text-lg uppercase tracking-wider">
            Station 3: Wire the Rooftop Hub
          </span>
        </div>
        <p className="text-slate-100 text-sm sm:text-base font-bold max-w-lg">
          Solve for missing cable angles x, y, and z using straight lines (180°), vertically opposite angles, and full turns (360°)!
        </p>
      </div>

      {/* SVG Composite Hub Diagram */}
      <div className="bg-[#0e0624] border-2 border-purple-400/30 rounded-3xl p-3 sm:p-4 shadow-inner flex items-center justify-center">
        <svg width="320" height="260" viewBox="0 0 280 240" className="overflow-visible">
          {/* Horizontal Straight Line Beam (180°) */}
          <line x1="20" y1="120" x2="260" y2="120" stroke="#94a3b8" strokeWidth="3.5" />
          <text x="240" y="112" fill="#94a3b8" fontSize="11" className="font-display font-black">180° BEAM</text>

          {/* Crossing Diagonal Cable */}
          <line x1="60" y1="210" x2="220" y2="30" stroke="#e2e8f0" strokeWidth="3.5" />

          {/* Central Hub Ring */}
          <circle cx="140" cy="120" r="20" fill="#1e143c" stroke="#38bdf8" strokeWidth="3" />
          <circle cx="140" cy="120" r="5" fill="#facc15" />

          {/* Top-Right Known Angle (65°) */}
          <path d="M 180 120 A 40 40 0 0 0 168 85" fill="none" stroke="#facc15" strokeWidth="3.5" />
          <text x="195" y="95" fill="#facc15" className="font-display font-900" fontSize="17">65°</text>

          {/* Top-Left Angle x (Target 115°) */}
          <path d="M 168 85 A 40 40 0 0 0 100 120" fill="none" stroke={solvedX ? '#4ade80' : '#38bdf8'} strokeWidth="3.5" />
          <text
            x="115"
            y="90"
            fill={solvedX ? '#4ade80' : '#38bdf8'}
            className="font-display font-900"
            fontSize="17"
          >
            {solvedX ? '115° ✓' : 'x°'}
          </text>

          {/* Bottom-Left Angle y (Target 65° - vertically opposite to 65°) */}
          <path d="M 100 120 A 40 40 0 0 0 112 155" fill="none" stroke={solvedY ? '#4ade80' : '#ec4899'} strokeWidth="3.5" />
          <text
            x="85"
            y="155"
            fill={solvedY ? '#4ade80' : '#ec4899'}
            className="font-display font-900"
            fontSize="17"
          >
            {solvedY ? '65° ✓' : 'y°'}
          </text>

          {/* Bottom-Right Angle z (Target 115°) */}
          <path d="M 112 155 A 40 40 0 0 0 180 120" fill="none" stroke={solvedZ ? '#4ade80' : '#c084fc'} strokeWidth="3.5" />
          <text
            x="155"
            y="160"
            fill={solvedZ ? '#4ade80' : '#c084fc'}
            className="font-display font-900"
            fontSize="17"
          >
            {solvedZ ? '115° ✓' : 'z°'}
          </text>
        </svg>
      </div>

      {/* 3 Input Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-lg">
        {/* Input X */}
        <div className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 ${
          solvedX ? 'bg-emerald-950/70 border-emerald-400' : 'bg-[#14082c] border-purple-400/40'
        }`}>
          <span className="font-display font-900 text-xs sm:text-sm text-cyan-300">
            Angle x (Straight Line)
          </span>
          <div className="flex items-center gap-1">
            <input
              type="number"
              placeholder="?"
              value={inputX}
              onChange={(e) => setInputX(e.target.value)}
              className="w-18 bg-[#0c0424] border border-white/20 rounded-xl p-1.5 text-center text-white font-display font-900 text-lg outline-none focus:border-cyan-400"
            />
            <span className="text-white font-black text-lg">°</span>
          </div>
          <span className="text-xs text-slate-200 font-bold">180° − 65° = ?</span>
        </div>

        {/* Input Y */}
        <div className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 ${
          solvedY ? 'bg-emerald-950/70 border-emerald-400' : 'bg-[#14082c] border-purple-400/40'
        }`}>
          <span className="font-display font-900 text-xs sm:text-sm text-pink-300">
            Angle y (Opposite to 65°)
          </span>
          <div className="flex items-center gap-1">
            <input
              type="number"
              placeholder="?"
              value={inputY}
              onChange={(e) => setInputY(e.target.value)}
              className="w-18 bg-[#0c0424] border border-white/20 rounded-xl p-1.5 text-center text-white font-display font-900 text-lg outline-none focus:border-pink-400"
            />
            <span className="text-white font-black text-lg">°</span>
          </div>
          <span className="text-xs text-slate-200 font-bold">Vertically Opposite</span>
        </div>

        {/* Input Z */}
        <div className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 ${
          solvedZ ? 'bg-emerald-950/70 border-emerald-400' : 'bg-[#14082c] border-purple-400/40'
        }`}>
          <span className="font-display font-900 text-xs sm:text-sm text-purple-300">
            Angle z (Lower Beam)
          </span>
          <div className="flex items-center gap-1">
            <input
              type="number"
              placeholder="?"
              value={inputZ}
              onChange={(e) => setInputZ(e.target.value)}
              className="w-18 bg-[#0c0424] border border-white/20 rounded-xl p-1.5 text-center text-white font-display font-900 text-lg outline-none focus:border-purple-400"
            />
            <span className="text-white font-black text-lg">°</span>
          </div>
          <span className="text-xs text-slate-200 font-bold">180° − y° = ?</span>
        </div>
      </div>

      {/* Completion Banner */}
      {allSolved && (
        <div className="w-full max-w-md bg-emerald-950/90 border-2 border-emerald-400 rounded-2xl p-4 flex flex-col items-center gap-2 shadow-2xl fade-in-up mt-1">
          <span className="text-3xl">🎉</span>
          <p className="font-display font-900 text-emerald-300 text-base sm:text-lg">
            All 3 Hub Angles Calculated Correctly!
          </p>
          <p className="text-xs sm:text-sm text-slate-200 font-bold">
            Verification: 65° + 115° + 65° + 115° = 360° full turn!
          </p>
          <button
            onClick={onComplete}
            className="btn-gold text-sm sm:text-base font-900 px-7 py-2.5 rounded-full shadow-lg cursor-pointer"
          >
            Complete Station ✓
          </button>
        </div>
      )}
    </div>
  );
}
