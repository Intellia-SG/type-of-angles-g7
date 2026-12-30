import React, { useState } from 'react';
import { narrate } from '../../utils/audio.js';
import { simFeedbackNarration, simSuccessNarration } from '../../utils/narration.js';
import { polarToCartesian, describeArc } from '../../utils/angleMath.js';

/**
 * Station C: Rooftop Solar Hub & 360° City Audit
 * Aligned with Story Section C (Angles Around a Point = 360° + Combining Rules)
 */
export function StationCSolarHub({ onComplete, audioEnabled = true }) {
  // Fixed 3 solar panel cables: 85° + 100° + 75° = 260°
  // Target 4th cable (NW Backup Grid) = 100° so total = 360°
  const FIXED = [85, 100, 75];
  const FIXED_SUM = 260;

  const [nwAngle, setNwAngle] = useState(60); // starts at 60° (visible 40° gap!)
  const [auditChoice, setAuditChoice] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const totalDeg = FIXED_SUM + nwAngle;
  const diffFrom360 = 360 - totalDeg;
  const isHubLocked = totalDeg === 360;

  const updateNw = (val) => {
    const next = Math.max(20, Math.min(160, val));
    setNwAngle(next);
    if (FIXED_SUM + next === 360 && audioEnabled) {
      narrate(simFeedbackNarration('spot-correct'), true);
    }
  };

  const handleAuditSelect = (isCorrect) => {
    setAuditChoice(isCorrect);
    if (isCorrect && isHubLocked) {
      setIsCompleted(true);
      if (audioEnabled) narrate(simSuccessNarration(2), true);
    } else if (!isCorrect && audioEnabled) {
      narrate(simFeedbackNarration('spot-wrong'), true);
    }
  };

  // Build cumulative rays for SVG
  const sectors = [
    { name: 'NE Morning', deg: 85, color: '#38bdf8' },
    { name: 'SE Midday', deg: 100, color: '#4ade80' },
    { name: 'SW Afternoon', deg: 75, color: '#facc15' },
    { name: 'NW Backup', deg: nwAngle, color: isHubLocked ? '#c084fc' : '#f43f5e' }
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 flex-1 min-h-0 overflow-hidden">
        {/* Left: Rich Solar Array Hub Architectural SVG (6 cols) */}
        <div className="md:col-span-6 bg-[#0b0420] border-2 border-purple-400/35 rounded-2xl p-2 flex flex-col items-center justify-between overflow-hidden">
          <div className="w-full flex items-center justify-between text-xs px-1">
            <span className="font-display font-black text-cyan-300">☀️ Rooftop Solar Cable Hub</span>
            <span className={`font-mono font-black px-2 py-0.5 rounded-full border ${
              isHubLocked
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                : 'bg-amber-500/20 border-amber-400 text-amber-300'
            }`}>
              Total: {totalDeg}° / 360°
            </span>
          </div>

          <svg viewBox="0 0 260 210" className="w-full flex-1 min-h-0 max-h-[200px]">
            {/* Wooden rooftop deck grid */}
            <rect width="260" height="210" rx="12" fill="#13092b" />
            {[40, 80, 120, 160].map((y) => (
              <line key={y} x1="8" y1={y} x2="252" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            ))}
            {/* 4 Solar Panel Array Silhouettes in Corners */}
            <rect x="12" y="12" width="44" height="26" rx="4" fill="#1d4ed8" opacity="0.55" stroke="#60a5fa" />
            <rect x="204" y="12" width="44" height="26" rx="4" fill="#1d4ed8" opacity="0.55" stroke="#60a5fa" />
            <rect x="12" y="172" width="44" height="26" rx="4" fill="#1d4ed8" opacity="0.55" stroke="#60a5fa" />
            <rect x="204" y="172" width="44" height="26" rx="4" fill="#1d4ed8" opacity="0.55" stroke="#60a5fa" />

            {(() => {
              const cx = 130;
              const cy = 105;
              const r = 76;
              let cursor = 0;
              const items = [];

              sectors.forEach((sec, idx) => {
                const startA = cursor;
                const endA = Math.min(359.9, cursor + sec.deg);
                const rayPt = polarToCartesian(cx, cy, r, startA);
                const arcR = idx % 2 === 0 ? 32 : 40;
                const midA = startA + sec.deg / 2;
                const lblPt = polarToCartesian(cx, cy, 56, midA);

                items.push(
                  <g key={sec.name}>
                    <line x1={cx} y1={cy} x2={rayPt.x} y2={rayPt.y} stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
                    <path d={describeArc(cx, cy, arcR, startA, endA)} fill="none" stroke={sec.color} strokeWidth="3.5" />
                    <text x={lblPt.x} y={lblPt.y} textAnchor="middle" dominantBaseline="central" fill={sec.color} fontSize="12" fontWeight="900">
                      {idx === 3 ? (isHubLocked ? `${sec.deg}° ✓` : `${sec.deg}°?`) : `${sec.deg}°`}
                    </text>
                  </g>
                );
                cursor += sec.deg;
              });

              // Draw the closing boundary ray if total < 360 so gap is visually obvious!
              if (!isHubLocked && totalDeg < 360) {
                const gapPt = polarToCartesian(cx, cy, r, totalDeg);
                items.push(
                  <line
                    key="gap-ray"
                    x1={cx}
                    y1={cy}
                    x2={gapPt.x}
                    y2={gapPt.y}
                    stroke="#f43f5e"
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />
                );
              }

              return (
                <>
                  <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
                  {items}
                  <circle cx={cx} cy={cy} r="14" fill="#1e143c" stroke={isHubLocked ? '#4ade80' : '#38bdf8'} strokeWidth="2.5" />
                  <circle cx={cx} cy={cy} r="4" fill="#facc15" />
                </>
              );
            })()}
          </svg>

          {/* Status Pill */}
          <p className={`text-[11px] font-extrabold text-center py-0.5 px-2 rounded-lg w-full ${
            isHubLocked
              ? 'bg-emerald-950/70 text-emerald-300'
              : diffFrom360 > 0
              ? 'bg-amber-950/60 text-amber-300'
              : 'bg-rose-950/70 text-rose-300'
          }`}>
            {isHubLocked
              ? '🎯 Full 360° Turn Sealed! All 4 solar arrays locked.'
              : diffFrom360 > 0
              ? `Gap Detected: Need +${diffFrom360}° more to complete 360°!`
              : `Overlap Alert: Reduce by ${Math.abs(diffFrom360)}° to fit within 360°!`}
          </p>
        </div>

        {/* Right: Controls + Telemetry + Final Audit Check (6 cols) */}
        <div className="md:col-span-6 flex flex-col justify-between gap-2 overflow-hidden">
          {/* 4 Cable Telemetry Chips */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-1.5">
            <span className="text-xs font-display font-black text-amber-300">
              Step 1: Tune NW Backup Cable to Complete 360°
            </span>
            <div className="grid grid-cols-4 gap-1 text-center text-[11px]">
              <div className="bg-black/30 rounded-lg p-1 border border-cyan-400/30">
                <span className="text-slate-400 block text-[9px]">NE</span>
                <span className="font-mono font-black text-cyan-300">85°</span>
              </div>
              <div className="bg-black/30 rounded-lg p-1 border border-emerald-400/30">
                <span className="text-slate-400 block text-[9px]">SE</span>
                <span className="font-mono font-black text-emerald-300">100°</span>
              </div>
              <div className="bg-black/30 rounded-lg p-1 border border-amber-400/30">
                <span className="text-slate-400 block text-[9px]">SW</span>
                <span className="font-mono font-black text-amber-300">75°</span>
              </div>
              <div className={`bg-black/40 rounded-lg p-1 border-2 ${isHubLocked ? 'border-emerald-400' : 'border-rose-400'}`}>
                <span className="text-slate-300 block text-[9px]">NW (You)</span>
                <span className="font-mono font-black text-white">{nwAngle}°</span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-center text-slate-200 bg-black/30 rounded-lg py-1">
              85° + 100° + 75° + <strong className="text-amber-300">{nwAngle}°</strong> = <strong className={isHubLocked ? 'text-emerald-300' : 'text-rose-300'}>{totalDeg}°</strong>
            </div>

            {/* Stepper Controls */}
            <div className="flex items-center gap-1.5">
              <button onClick={() => updateNw(nwAngle - 10)} className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-black cursor-pointer">−10°</button>
              <button onClick={() => updateNw(nwAngle - 5)} className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-black cursor-pointer">−5°</button>
              <input
                type="range"
                min="20"
                max="160"
                step="5"
                value={nwAngle}
                onChange={(e) => updateNw(Number(e.target.value))}
                className="flex-1 accent-amber-400 cursor-pointer h-2"
                aria-label="NW cable angle slider"
              />
              <button onClick={() => updateNw(nwAngle + 5)} className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-black cursor-pointer">+5°</button>
              <button onClick={() => updateNw(nwAngle + 10)} className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-black cursor-pointer">+10°</button>
            </div>
          </div>

          {/* Step 2: City Code Verification */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col justify-between gap-1.5 flex-1">
            <span className="text-xs font-display font-black text-amber-300">
              Step 2: Why must all 4 solar hub cables sum to 360°?
            </span>

            <button
              onClick={() => handleAuditSelect(true)}
              className={`p-2 rounded-xl border text-left text-[11px] font-bold cursor-pointer transition ${
                auditChoice === true
                  ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                  : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
              }`}
            >
              ✓ Angles around a central point complete one full turn of 360°!
            </button>

            <button
              onClick={() => handleAuditSelect(false)}
              className={`p-2 rounded-xl border text-left text-[11px] font-bold cursor-pointer transition ${
                auditChoice === false
                  ? 'bg-rose-950/90 border-rose-400 text-rose-200'
                  : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
              }`}
            >
              ✗ Because a straight line is 360° and 4 cables always equal 90° each!
            </button>

            <button
              disabled={!isHubLocked || auditChoice !== true}
              onClick={() => {
                if (!isCompleted && audioEnabled) narrate(simSuccessNarration(2), true);
                if (onComplete) onComplete();
              }}
              className="btn-gold text-xs font-black py-2 px-4 rounded-full w-full disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              Complete Station C ✓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
