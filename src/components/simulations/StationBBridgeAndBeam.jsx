import React, { useState } from 'react';
import { narrate } from '../../utils/audio.js';
import { simFeedbackNarration, simSuccessNarration } from '../../utils/narration.js';
import { polarToCartesian, describeArc } from '../../utils/angleMath.js';

/**
 * Station B: Suspension Bridge & Steel Girder Lab
 * Aligned with Story Section B (Vertically Opposite Angles + Straight Line Sum = 180°)
 */
export function StationBBridgeAndBeam({ onComplete, audioEnabled = true }) {
  const [cableAngle, setCableAngle] = useState(65); // live exploration slider
  const [oppChoice, setOppChoice] = useState(null); // must solve 65°
  const [adjChoice, setAdjChoice] = useState(null); // must solve 115°
  const [errorFix, setErrorFix] = useState(null); // fix intern's 125° mistake -> 115°
  const [isCompleted, setIsCompleted] = useState(false);

  const straightPartner = 180 - cableAngle;
  const isLockedMission = cableAngle === 65;

  const allSolved = oppChoice === 65 && adjChoice === 115 && errorFix === '115';

  const handleSelectOpp = (val) => {
    setOppChoice(val);
    if (val === 65) {
      if (audioEnabled) narrate(simFeedbackNarration('spot-correct'), true);
    } else if (audioEnabled) {
      narrate(simFeedbackNarration('opposite-rule'), true);
    }
  };

  const handleSelectAdj = (val) => {
    setAdjChoice(val);
    if (val === 115) {
      if (audioEnabled) narrate(simFeedbackNarration('spot-correct'), true);
    } else if (audioEnabled) {
      narrate(simFeedbackNarration('straight-rule'), true);
    }
  };

  const handleFixError = (val) => {
    setErrorFix(val);
    if (val === '115') {
      setIsCompleted(true);
      if (audioEnabled) narrate(simSuccessNarration(1), true);
    } else if (audioEnabled) {
      narrate(simFeedbackNarration('straight-rule'), true);
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      {/* 1. Interactive Bridge & Steel Girder Schematic + Live Load Slider */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 flex-1 min-h-0 overflow-hidden">
        {/* Left: Rich Suspension Bridge Cable Crossing Scene (7 cols) */}
        <div className="md:col-span-7 bg-[#0b0420] border-2 border-purple-400/35 rounded-2xl p-2 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-xs px-1">
            <span className="font-display font-black text-cyan-300">
              🌉 Pedestrian Bridge Cable & Steel Girder
            </span>
            <span className="text-[11px] font-mono font-black text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-400/40">
              {cableAngle}° + {straightPartner}° = 180° ✓
            </span>
          </div>

          <svg viewBox="0 0 360 210" className="w-full flex-1 min-h-0">
            <defs>
              <linearGradient id="sunsetBridge" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e1b4b" />
                <stop offset="65%" stopColor="#311042" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>
            <rect width="360" height="210" rx="12" fill="url(#sunsetBridge)" />
            {/* River & Bridge Tower silhouettes */}
            <rect x="0" y="175" width="360" height="35" fill="#0c1938" opacity="0.7" />
            <rect x="40" y="20" width="12" height="165" fill="#334155" opacity="0.55" />
            <rect x="308" y="20" width="12" height="165" fill="#334155" opacity="0.55" />

            {/* Horizontal 180° Steel Girder Deck */}
            <rect x="14" y="102" width="332" height="12" rx="3" fill="#475569" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="14" y1="108" x2="346" y2="108" stroke="#94a3b8" strokeWidth="2.5" />

            {(() => {
              const cx = 180;
              const cy = 108;
              const len = 95;
              const cEnd1 = polarToCartesian(cx, cy, len, cableAngle);
              const cEnd2 = polarToCartesian(cx, cy, len, cableAngle + 180);

              return (
                <>
                  {/* Crossing Steel Suspension Cable */}
                  <line x1={cEnd2.x} y1={cEnd2.y} x2={cEnd1.x} y2={cEnd1.y} stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />

                  {/* Known angle arc (top-right: 0 to cableAngle) */}
                  <path d={describeArc(cx, cy, 34, 0, cableAngle)} fill="none" stroke="#facc15" strokeWidth="3.5" />
                  {/* Vertically opposite arc (bottom-left: 180 to 180+cableAngle) */}
                  <path d={describeArc(cx, cy, 34, 180, 180 + cableAngle)} fill="none" stroke="#ec4899" strokeWidth="3.5" />
                  {/* Adjacent straight-line arc (top-left: cableAngle to 180) */}
                  <path d={describeArc(cx, cy, 42, cableAngle, 180)} fill="none" stroke="#38bdf8" strokeWidth="3.5" />

                  {/* Central Bolted Pin */}
                  <circle cx={cx} cy={cy} r="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
                  <circle cx={cx} cy={cy} r="2.5" fill="#facc15" />

                  {/* Labels */}
                  {(() => {
                    const pGiven = polarToCartesian(cx, cy, 56, Math.max(20, cableAngle / 2));
                    const pOpp = polarToCartesian(cx, cy, 56, 180 + Math.max(20, cableAngle / 2));
                    const pAdj = polarToCartesian(cx, cy, 62, cableAngle + straightPartner / 2);
                    return (
                      <>
                        <text x={pGiven.x} y={pGiven.y} textAnchor="middle" dominantBaseline="central" fill="#facc15" fontSize="14" fontWeight="900">
                          {cableAngle}°
                        </text>
                        <text x={pOpp.x} y={pOpp.y} textAnchor="middle" dominantBaseline="central" fill="#f472b6" fontSize="14" fontWeight="900">
                          {oppChoice === 65 && isLockedMission ? '65° ✓' : isLockedMission ? 'y°' : `${cableAngle}°`}
                        </text>
                        <text x={pAdj.x} y={pAdj.y} textAnchor="middle" dominantBaseline="central" fill="#38bdf8" fontSize="14" fontWeight="900">
                          {adjChoice === 115 && isLockedMission ? '115° ✓' : isLockedMission ? 'x°' : `${straightPartner}°`}
                        </text>
                      </>
                    );
                  })()}
                </>
              );
            })()}
            <text x="336" y="96" textAnchor="end" fill="#cbd5e1" fontSize="9.5" fontWeight="800">180° STEEL BEAM</text>
          </svg>

          {/* Interactive Angle Tester */}
          <div className="flex items-center gap-2 px-1 pt-1">
            <span className="text-[11px] font-bold text-slate-300 shrink-0">Test Cable Angle:</span>
            <input
              type="range"
              min="35"
              max="85"
              step="5"
              value={cableAngle}
              onChange={(e) => setCableAngle(Number(e.target.value))}
              className="flex-1 accent-cyan-400 cursor-pointer h-1.5"
              aria-label="Bridge cable angle slider"
            />
            <button
              onClick={() => setCableAngle(65)}
              className={`px-2.5 py-0.5 rounded-lg text-[11px] font-black border cursor-pointer ${
                isLockedMission ? 'bg-amber-400 text-slate-950 border-amber-200' : 'bg-white/10 text-amber-300 border-amber-400/40'
              }`}
            >
              Mission 65°
            </button>
          </div>
        </div>

        {/* Right: Step-by-Step Grade 5–7 Interactive Challenge (5 cols) */}
        <div className="md:col-span-5 flex flex-col justify-between gap-2 overflow-hidden">
          {/* Card 1: Opposite Angle y° */}
          <div className={`rounded-2xl border p-2.5 flex flex-col gap-1 ${
            oppChoice === 65 ? 'bg-emerald-950/60 border-emerald-400' : 'bg-[#120728]/95 border-purple-400/30'
          }`}>
            <span className="text-xs font-display font-black text-pink-300">
              1. Find Opposite Cable y° (when main = 65°):
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {[25, 65, 115].map((v) => (
                <button
                  key={v}
                  onClick={() => handleSelectOpp(v)}
                  className={`py-1.5 rounded-xl font-display font-black text-xs cursor-pointer border transition ${
                    oppChoice === v
                      ? v === 65
                        ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                        : 'bg-rose-600 text-white border-rose-300'
                      : 'bg-white/10 hover:bg-white/20 text-white border-white/15'
                  }`}
                >
                  {v}°
                </button>
              ))}
            </div>
          </div>

          {/* Card 2: Straight Line Angle x° */}
          <div className={`rounded-2xl border p-2.5 flex flex-col gap-1 ${
            adjChoice === 115 ? 'bg-emerald-950/60 border-emerald-400' : 'bg-[#120728]/95 border-purple-400/30'
          }`}>
            <span className="text-xs font-display font-black text-cyan-300">
              2. Find Beam Partner x° (180° − 65°):
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {[105, 115, 125].map((v) => (
                <button
                  key={v}
                  onClick={() => handleSelectAdj(v)}
                  className={`py-1.5 rounded-xl font-display font-black text-xs cursor-pointer border transition ${
                    adjChoice === v
                      ? v === 115
                        ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                        : 'bg-rose-600 text-white border-rose-300'
                      : 'bg-white/10 hover:bg-white/20 text-white border-white/15'
                  }`}
                >
                  {v}°
                </button>
              ))}
            </div>
          </div>

          {/* Card 3: Spot & Fix Intern's Clipboard Error */}
          <div className={`rounded-2xl border p-2.5 flex flex-col gap-1 flex-1 justify-between ${
            errorFix === '115' ? 'bg-emerald-950/60 border-emerald-400' : 'bg-[#120728]/95 border-rose-400/40'
          }`}>
            <span className="text-[11px] font-display font-black text-rose-300">
              ⚠ 3. Fix Intern Clipboard: Wrote 65° + <span className="line-through">125°</span> on straight beam!
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => handleFixError('115')}
                className={`py-1.5 px-2 rounded-xl text-[11px] font-black border cursor-pointer ${
                  errorFix === '115'
                    ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                    : 'bg-white/10 hover:bg-white/20 text-white border-white/15'
                }`}
              >
                Fix to 115° (180−65)
              </button>
              <button
                onClick={() => handleFixError('295')}
                className={`py-1.5 px-2 rounded-xl text-[11px] font-black border cursor-pointer ${
                  errorFix === '295'
                    ? 'bg-rose-600 text-white border-rose-300'
                    : 'bg-white/10 hover:bg-white/20 text-white border-white/15'
                }`}
              >
                Fix to 295° (360−65)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Audit Bar */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-xl px-3 py-2 flex items-center justify-between gap-2 shrink-0">
        <span className="text-xs font-extrabold text-slate-200">
          {allSolved
            ? '✓ Bridge & Girder Verified: Opposite angles match (65°=65°) & straight beam sums to 180°!'
            : 'Complete all 3 checks above to certify the Suspension Bridge & Steel Girder.'}
        </span>

        {allSolved && (
          <button
            onClick={() => {
              if (!isCompleted && audioEnabled) narrate(simSuccessNarration(1), true);
              if (onComplete) onComplete();
            }}
            className="btn-gold text-xs font-black py-1.5 px-5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer shrink-0"
          >
            Complete Station B ✓
          </button>
        )}
      </div>
    </div>
  );
}
