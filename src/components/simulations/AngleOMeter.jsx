import React, { useState } from 'react';
import { AngleVisual } from '../shared/AngleVisual.jsx';
import { classify, classificationLabel } from '../../utils/angleMath.js';

/**
 * Station 1: The Angle-O-Meter (Concept Discovery Lab)
 */
export function AngleOMeter({ onComplete }) {
  const [angle, setAngle] = useState(45);
  const [visitedRanges, setVisitedRanges] = useState(new Set(['acute']));
  const [showMcq, setShowMcq] = useState(false);
  const [selectedMcq, setSelectedMcq] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentType = classify(angle);

  const updateAngle = (newAngle) => {
    const clamped = Math.max(1, Math.min(359, newAngle));
    setAngle(clamped);
    const type = classify(clamped);

    setVisitedRanges((prev) => {
      const next = new Set(prev);
      next.add(type);
      if (next.size >= 5 && !showMcq) {
        setShowMcq(true);
      }
      return next;
    });
  };

  const requiredTypes = ['acute', 'right', 'obtuse', 'straight', 'reflex'];
  const allVisited = requiredTypes.every((t) => visitedRanges.has(t));

  const handleMcqSelect = (ans) => {
    setSelectedMcq(ans);
    if (ans === 'Reflex angle') {
      setIsCompleted(true);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-2.5 sm:gap-3 text-center select-none pt-1">
      {/* Top Header & Degree Display */}
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-center gap-3">
          <span className="text-4xl sm:text-5xl text-amber-400 font-display font-900 tracking-tight">
            {Math.round(angle)}°
          </span>
          <span className="bg-[#1e143c] border border-cyan-400/50 text-cyan-300 font-display font-900 text-sm sm:text-lg px-4 py-1.5 rounded-full shadow-md">
            {classificationLabel(currentType)}
          </span>
        </div>
        <p className="text-slate-100 text-sm sm:text-base font-extrabold max-w-lg">
          Sweep the ray 0°→360° to discover all 5 angle families!
        </p>
      </div>

      {/* SVG Angle Display */}
      <div className="bg-[#0e0624] border-2 border-purple-400/30 rounded-3xl p-2 sm:p-2.5 shadow-inner flex items-center justify-center">
        <AngleVisual
          type="single"
          data={{ deg: angle, showClassification: false, label: `${Math.round(angle)}°`, size: 280 }}
          compact={false}
        />
      </div>

      {/* Angle Slider + -5/-1/+1/+5 Keyboard Accessible Buttons */}
      <div className="w-full max-w-md flex flex-col items-center gap-3">
        {/* Range Slider */}
        <div className="w-full flex items-center gap-3">
          <span className="text-xs sm:text-sm font-black text-slate-200">0°</span>
          <input
            type="range"
            min="1"
            max="359"
            value={angle}
            onChange={(e) => updateAngle(Number(e.target.value))}
            className="flex-1 accent-amber-400 cursor-pointer h-2.5 bg-purple-900 rounded-lg outline-none"
            aria-label="Angle sweep slider"
          />
          <span className="text-xs sm:text-sm font-black text-slate-200">360°</span>
        </div>

        {/* Step Buttons Row */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => updateAngle(angle - 5)}
            className="px-3.5 py-1.5 sm:py-2 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-purple-400/40 text-white font-black text-xs sm:text-sm cursor-pointer"
            aria-label="Decrease 5 degrees"
          >
            −5°
          </button>
          <button
            onClick={() => updateAngle(angle - 1)}
            className="px-3.5 py-1.5 sm:py-2 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-purple-400/40 text-white font-black text-xs sm:text-sm cursor-pointer"
            aria-label="Decrease 1 degree"
          >
            −1°
          </button>
          <button
            onClick={() => updateAngle(90)}
            className={`px-3.5 py-1.5 sm:py-2 rounded-xl border text-xs sm:text-sm font-black cursor-pointer ${
              angle === 90 ? 'bg-emerald-600 text-white border-emerald-300' : 'bg-purple-950 text-slate-200 border-white/20'
            }`}
          >
            Snap 90°
          </button>
          <button
            onClick={() => updateAngle(180)}
            className={`px-3.5 py-1.5 sm:py-2 rounded-xl border text-xs sm:text-sm font-black cursor-pointer ${
              angle === 180 ? 'bg-purple-600 text-white border-purple-300' : 'bg-purple-950 text-slate-200 border-white/20'
            }`}
          >
            Snap 180°
          </button>
          <button
            onClick={() => updateAngle(angle + 1)}
            className="px-3.5 py-1.5 sm:py-2 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-purple-400/40 text-white font-black text-xs sm:text-sm cursor-pointer"
            aria-label="Increase 1 degree"
          >
            +1°
          </button>
          <button
            onClick={() => updateAngle(angle + 5)}
            className="px-3.5 py-1.5 sm:py-2 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-purple-400/40 text-white font-black text-xs sm:text-sm cursor-pointer"
            aria-label="Increase 5 degrees"
          >
            +5°
          </button>
        </div>
      </div>

      {/* 5-Family Discovery Tracker Checklist */}
      <div className="w-full max-w-lg bg-[#14082c]/90 border border-white/10 rounded-2xl p-2.5 flex items-center justify-between">
        {requiredTypes.map((t) => {
          const visited = visitedRanges.has(t);
          return (
            <div key={t} className="flex flex-col items-center">
              <span className={`text-lg font-black ${visited ? 'text-emerald-400' : 'text-slate-600'}`}>
                {visited ? '✓' : '○'}
              </span>
              <span className={`text-xs font-black uppercase tracking-wider ${visited ? 'text-white' : 'text-slate-400'}`}>
                {t}
              </span>
            </div>
          );
        })}
      </div>

      {/* Confirmation MCQ when all 5 visited */}
      {showMcq && !isCompleted && (
        <div className="w-full max-w-md bg-[#190c3a] border-2 border-amber-400/50 rounded-2xl p-3.5 flex flex-col items-center gap-2.5 shadow-xl fade-in-up">
          <p className="font-display font-900 text-base sm:text-lg text-amber-300">
            Quick Check: What type is a 200° angle?
          </p>
          <div className="grid grid-cols-2 gap-2.5 w-full">
            {['Obtuse angle', 'Straight angle', 'Reflex angle', 'Right angle'].map((opt) => (
              <button
                key={opt}
                onClick={() => handleMcqSelect(opt)}
                className={`py-2.5 px-3.5 rounded-xl font-display font-black text-sm sm:text-base transition cursor-pointer ${
                  selectedMcq === opt
                    ? opt === 'Reflex angle'
                      ? 'bg-emerald-600 text-white border-2 border-emerald-300 shadow-md'
                      : 'bg-rose-600 text-white animate-shake'
                    : 'bg-[#0f0622] hover:bg-[#201045] text-slate-100 border border-white/20'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {selectedMcq && selectedMcq !== 'Reflex angle' && (
            <span className="text-rose-400 text-xs sm:text-sm font-bold">
              Remember: greater than 180° is a reflex angle! Try again.
            </span>
          )}
        </div>
      )}

      {/* Completion Panel */}
      {isCompleted && (
        <div className="w-full max-w-md bg-emerald-950/80 border-2 border-emerald-400 rounded-2xl p-4 flex flex-col items-center gap-2.5 shadow-2xl fade-in-up">
          <span className="text-3xl">🎉</span>
          <p className="font-display font-900 text-emerald-300 text-lg sm:text-xl">
            Angle-O-Meter Calibrated!
          </p>
          <p className="text-slate-100 text-sm sm:text-base font-bold">
            You explored acute, right, obtuse, straight, and reflex angle ranges!
          </p>
          <button
            onClick={onComplete}
            className="btn-gold text-sm sm:text-base font-900 px-7 py-2.5 rounded-full shadow-lg mt-1 cursor-pointer"
          >
            Complete Station ✓
          </button>
        </div>
      )}
    </div>
  );
}
