import React, { useState, useEffect, useRef } from 'react';
import { FloatingSymbols } from '../shared/FloatingNumbers.jsx';
import { STORY_PANELS } from '../../data/storyContent.js';
import { narrate, stopNarration } from '../../utils/audio.js';
import { storyNarration } from '../../utils/narration.js';

export function StoryPhase({ muted, onDone, onSlideChange }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = STORY_PANELS[slideIdx];

  // Ref guard to prevent retriggering effect loop
  const slideChangeRef = useRef(onSlideChange);
  slideChangeRef.current = onSlideChange;

  useEffect(() => {
    if (slideChangeRef.current) {
      slideChangeRef.current(slideIdx + 1, STORY_PANELS.length);
    }
  }, [slideIdx]);

  useEffect(() => {
    if (!muted) narrate(storyNarration(slideIdx), true);
    return () => stopNarration();
  }, [slideIdx, muted]);

  const goNext = () => {
    if (slideIdx < STORY_PANELS.length - 1) {
      setSlideIdx(i => i + 1);
    } else {
      onDone();
    }
  };

  const goPrev = () => {
    if (slideIdx > 0) setSlideIdx(i => i - 1);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      {/* Main Story Card */}
      <div className="w-full max-w-5xl max-h-[92vh] bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-5 sm:p-8 shadow-2xl backdrop-blur-md grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 items-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Left Column: Visual Illustration Container */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 h-64 sm:h-[380px] md:h-[420px] w-full bg-gradient-to-br from-[#12072b] to-[#24104d] flex items-center justify-center shrink-0">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover rounded-3xl hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              if (e.currentTarget.nextElementSibling) {
                e.currentTarget.nextElementSibling.style.display = 'block';
              }
            }}
          />
          <div className="hidden w-full h-full p-4">
            <StoryGraphic panelId={slide.id} />
          </div>
        </div>

        {/* Right Column: Typography & Callouts */}
        <div className="flex flex-col items-start text-left justify-center gap-3.5 overflow-y-auto max-h-full py-1">
          {/* Phase Badge */}
          <div className="flex items-center gap-2">
            <span className="text-xl">📖</span>
            <span className="text-amber-400 font-display font-800 text-xs uppercase tracking-wider">
              Story Panel {slide.id} of {STORY_PANELS.length}
            </span>
          </div>

          {/* Slide Title */}
          <h2 className="font-display font-900 text-2xl sm:text-3xl md:text-4xl text-amber-400 leading-tight drop-shadow-md">
            {slide.title}
          </h2>

          {/* Body Narrative */}
          <p className="text-slate-100 text-base sm:text-lg md:text-xl leading-relaxed font-extrabold drop-shadow-sm">
            {slide.body}
          </p>

          {/* Pull-Quote Sparkle Pill */}
          <div className="w-full bg-[#1e0e45] border-2 border-amber-400/60 rounded-2xl px-5 py-3 text-center text-amber-300 font-display font-900 text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg">
            <span className="shrink-0 text-xl">✨</span>
            <span className="leading-snug">"{slide.quote}"</span>
            <span className="shrink-0 text-xl">✨</span>
          </div>

          {/* Character Speech Bubble Pill */}
          <div className="flex items-center gap-3 w-full mt-1">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-500 to-amber-400 flex items-center justify-center text-2xl shadow-lg shrink-0 border border-white/30">
              {slide.characterEmoji}
            </div>
            <div className="bg-white text-[#0c031d] rounded-2xl px-5 py-2.5 font-display font-900 text-xs sm:text-sm shadow-xl flex-1 text-left leading-snug">
              <span className="text-purple-900 font-black block text-[10px] uppercase">
                {slide.character}:
              </span>
              {slide.bubble}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Row: Back, Dots, Next */}
      <div className="w-full max-w-4xl flex items-center justify-between mt-3 z-20 shrink-0">
        <button
          onClick={goPrev}
          disabled={slideIdx === 0}
          className="bg-[#1c0d3a]/90 hover:bg-[#2c1859] border-2 border-white/30 text-white font-display font-900 text-base sm:text-lg px-8 py-3 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-xl hover:scale-105"
        >
          ← Back
        </button>

        {/* Dots Indicator */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {STORY_PANELS.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlideIdx(i)}
              className={`rounded-full transition-all cursor-pointer ${
                i === slideIdx
                  ? 'w-4 h-4 bg-amber-400 shadow-[0_0_16px_rgba(250,204,21,0.9)]'
                  : 'w-3 h-3 bg-white/30 hover:bg-white/60'
              }`}
              title={`Jump to Panel ${i + 1}`}
              aria-label={`Story Panel ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          className="btn-gold text-base sm:text-lg px-9 py-3 font-900 flex items-center gap-2 shadow-[0_0_35px_rgba(250,204,21,0.85)] hover:scale-105"
        >
          <span>{slideIdx === STORY_PANELS.length - 1 ? 'Enter Lab 🧪' : 'Next'}</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}

/**
 * Procedural SVG Graphic for each of the 6 story panels
 */
function StoryGraphic({ panelId }) {
  if (panelId === 1) {
    // Panel 1: Skyline & Failed Ramp Inspection Blueprint
    return (
      <svg viewBox="0 0 360 320" className="w-full h-full">
        {/* City Skyline Silhouette */}
        <rect x="20" y="80" width="40" height="180" fill="#1e143c" rx="4" />
        <rect x="70" y="40" width="55" height="220" fill="#2d1b6b" rx="4" />
        <rect x="135" y="100" width="50" height="160" fill="#1a0f4e" rx="4" />
        <rect x="195" y="60" width="60" height="200" fill="#2e1e5a" rx="4" />
        <rect x="265" y="110" width="45" height="150" fill="#1e143c" rx="4" />

        {/* Studio Rooftop Platform */}
        <rect x="10" y="240" width="340" height="20" fill="#3b1c8c" rx="6" />

        {/* Skater Ramp: Baseline, Incline, Angle Arc */}
        <polygon points="50,240 220,240 220,130" fill="rgba(244, 63, 94, 0.25)" stroke="#f43f5e" strokeWidth="3" />
        <line x1="50" y1="240" x2="220" y2="130" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" />
        {/* Angle indicator */}
        <path d="M 90 240 A 40 40 0 0 0 82 215" fill="none" stroke="#facc15" strokeWidth="3" />
        <text x="105" y="225" fill="#facc15" className="font-display font-900" fontSize="16">58° !</text>

        {/* Warning Stamp */}
        <g transform="translate(180, 80) rotate(-12)">
          <rect x="-10" y="-18" width="130" height="36" rx="8" fill="#e11d48" />
          <text x="55" y="6" textAnchor="middle" fill="#ffffff" className="font-display font-900" fontSize="13">REJECTED ⚠</text>
        </g>

        {/* Mascot Bot */}
        <circle cx="280" cy="200" r="28" fill="#38bdf8" />
        <text x="280" y="208" textAnchor="middle" fontSize="28">🤖</text>
      </svg>
    );
  }

  if (panelId === 2) {
    // Panel 2: The Angle Family Portrait (5 types)
    return (
      <svg viewBox="0 0 360 320" className="w-full h-full">
        {/* Acute */}
        <g transform="translate(40, 50)">
          <path d="M 0 40 L 45 40 L 35 5" fill="none" stroke="#38bdf8" strokeWidth="3" />
          <path d="M 20 40 A 20 20 0 0 0 17 24" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <text x="22" y="60" textAnchor="middle" fill="#38bdf8" className="font-display font-800" fontSize="11">Acute (&lt;90°)</text>
        </g>

        {/* Right */}
        <g transform="translate(155, 50)">
          <path d="M 0 40 L 45 40 M 0 40 L 0 -5" fill="none" stroke="#4ade80" strokeWidth="3" />
          <rect x="0" y="25" width="15" height="15" fill="none" stroke="#4ade80" strokeWidth="2" />
          <text x="22" y="60" textAnchor="middle" fill="#4ade80" className="font-display font-800" fontSize="11">Right (90°)</text>
        </g>

        {/* Obtuse */}
        <g transform="translate(260, 50)">
          <path d="M 10 40 L 55 40 L -15 15" fill="none" stroke="#facc15" strokeWidth="3" />
          <path d="M 30 40 A 25 25 0 0 0 4 27" fill="none" stroke="#facc15" strokeWidth="2" />
          <text x="22" y="60" textAnchor="middle" fill="#facc15" className="font-display font-800" fontSize="11">Obtuse (90°–180°)</text>
        </g>

        {/* Straight */}
        <g transform="translate(60, 180)">
          <line x1="-30" y1="20" x2="60" y2="20" stroke="#a855f7" strokeWidth="3.5" />
          <circle cx="15" cy="20" r="3.5" fill="#facc15" />
          <path d="M 35 20 A 20 20 0 0 0 -5 20" fill="none" stroke="#a855f7" strokeWidth="2" strokeDasharray="3 2" />
          <text x="15" y="45" textAnchor="middle" fill="#a855f7" className="font-display font-800" fontSize="11">Straight (=180°)</text>
        </g>

        {/* Reflex */}
        <g transform="translate(240, 180)">
          <path d="M 0 20 L 45 20 L 15 50" fill="none" stroke="#f43f5e" strokeWidth="3" />
          <circle cx="0" cy="20" r="3.5" fill="#facc15" />
          <path d="M 20 20 A 20 20 0 1 0 7 35" fill="none" stroke="#f43f5e" strokeWidth="2.5" />
          <text x="20" y="70" textAnchor="middle" fill="#f43f5e" className="font-display font-800" fontSize="11">Reflex (&gt;180°)</text>
        </g>
      </svg>
    );
  }

  if (panelId === 3) {
    // Panel 3: Two Cables Cross (Vertically Opposite = equal)
    return (
      <svg viewBox="0 0 360 320" className="w-full h-full">
        {/* Bridge Pylon Background */}
        <line x1="180" y1="20" x2="180" y2="290" stroke="rgba(255,255,255,0.15)" strokeWidth="6" />

        {/* Two Cables Crossing */}
        <line x1="50" y1="60" x2="310" y2="250" stroke="#f8fafc" strokeWidth="4" />
        <line x1="50" y1="250" x2="310" y2="60" stroke="#f8fafc" strokeWidth="4" />

        {/* Vertex */}
        <circle cx="180" cy="155" r="7" fill="#facc15" />

        {/* Top and Bottom Arcs Glowing Cyan */}
        <path d="M 148 132 A 40 40 0 0 1 212 132" fill="none" stroke="#38bdf8" strokeWidth="3" />
        <text x="180" y="115" textAnchor="middle" fill="#38bdf8" className="font-display font-900" fontSize="18">65°</text>

        <path d="M 148 178 A 40 40 0 0 0 212 178" fill="none" stroke="#38bdf8" strokeWidth="3" />
        <text x="180" y="210" textAnchor="middle" fill="#38bdf8" className="font-display font-900" fontSize="18">65°</text>

        {/* Callout Badge */}
        <rect x="70" y="270" width="220" height="34" rx="17" fill="#14082c" stroke="#38bdf8" strokeWidth="1.5" />
        <text x="180" y="292" textAnchor="middle" fill="#38bdf8" className="font-display font-900" fontSize="12">
          Vertically Opposite = EXACT MATCH!
        </text>
      </svg>
    );
  }

  if (panelId === 4) {
    // Panel 4: Straight Beam Support (Sum = 180°)
    return (
      <svg viewBox="0 0 360 320" className="w-full h-full">
        {/* Steel beam */}
        <rect x="20" y="170" width="320" height="16" fill="#334155" rx="4" />
        <line x1="20" y1="178" x2="340" y2="178" stroke="#cbd5e1" strokeWidth="3" />

        {/* Diagonal Strut */}
        <line x1="180" y1="178" x2="270" y2="60" stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
        <circle cx="180" cy="178" r="6" fill="#facc15" />

        {/* Angle 1 (118°) */}
        <path d="M 230 178 A 50 50 0 0 0 216 130" fill="none" stroke="#38bdf8" strokeWidth="3.5" />
        <text x="250" y="150" fill="#38bdf8" className="font-display font-900" fontSize="17">62°</text>

        {/* Angle 2 (62°) */}
        <path d="M 216 130 A 50 50 0 0 0 130 178" fill="none" stroke="#facc15" strokeWidth="3.5" />
        <text x="145" y="145" fill="#facc15" className="font-display font-900" fontSize="17">118°</text>

        {/* Sum Pill */}
        <rect x="80" y="225" width="200" height="36" rx="18" fill="#160a36" stroke="#c084fc" strokeWidth="1.5" />
        <text x="180" y="249" textAnchor="middle" fill="#facc15" className="font-display font-900" fontSize="14">
          118° + 62° = 180° (Half Turn)
        </text>
      </svg>
    );
  }

  if (panelId === 5) {
    // Panel 5: Rooftop Cable Hub (Sum = 360°)
    return (
      <svg viewBox="0 0 360 320" className="w-full h-full">
        {/* Central Hub Ring */}
        <circle cx="180" cy="150" r="28" fill="#1e143c" stroke="#38bdf8" strokeWidth="3" />
        <circle cx="180" cy="150" r="8" fill="#facc15" />

        {/* 4 Radiating Cables */}
        <line x1="180" y1="150" x2="280" y2="90" stroke="#f8fafc" strokeWidth="3.5" />
        <line x1="180" y1="150" x2="260" y2="230" stroke="#f8fafc" strokeWidth="3.5" />
        <line x1="180" y1="150" x2="90" y2="210" stroke="#f8fafc" strokeWidth="3.5" />
        <line x1="180" y1="150" x2="110" y2="70" stroke="#f8fafc" strokeWidth="3.5" />

        {/* Angle Labels */}
        <text x="240" y="160" fill="#38bdf8" className="font-display font-900" fontSize="15">85°</text>
        <text x="175" y="215" fill="#4ade80" className="font-display font-900" fontSize="15">100°</text>
        <text x="110" y="150" fill="#c084fc" className="font-display font-900" fontSize="15">100°</text>
        <text x="180" y="90" fill="#facc15" className="font-display font-900" fontSize="15">75°</text>

        {/* Full Turn Pill */}
        <rect x="70" y="260" width="220" height="34" rx="17" fill="#160a36" stroke="#facc15" strokeWidth="1.5" />
        <text x="180" y="283" textAnchor="middle" fill="#facc15" className="font-display font-900" fontSize="13">
          All 4 Angles Sum to 360° (Full Turn)
        </text>
      </svg>
    );
  }

  // Panel 6: Put It All Together
  return (
    <svg viewBox="0 0 360 320" className="w-full h-full">
      {/* Completed Ramp Blueprint with Certified Stamp */}
      <polygon points="40,240 260,240 260,110" fill="rgba(74, 222, 128, 0.2)" stroke="#4ade80" strokeWidth="3" />
      <line x1="40" y1="240" x2="260" y2="110" stroke="#4ade80" strokeWidth="4" />

      {/* Support Beam Cross */}
      <line x1="130" y1="240" x2="190" y2="145" stroke="#facc15" strokeWidth="3" />
      <line x1="190" y1="240" x2="130" y2="145" stroke="#facc15" strokeWidth="3" />

      {/* Correct Angle Arc */}
      <path d="M 80 240 A 40 40 0 0 0 74 218" fill="none" stroke="#4ade80" strokeWidth="3" />
      <text x="95" y="228" fill="#4ade80" className="font-display font-900" fontSize="15">45° ✓</text>

      {/* City Approved Stamp */}
      <g transform="translate(200, 60) rotate(8)">
        <rect x="-10" y="-18" width="130" height="36" rx="8" fill="#15803d" />
        <text x="55" y="6" textAnchor="middle" fill="#ffffff" className="font-display font-900" fontSize="12">
          APPROVED ✓
        </text>
      </g>

      <text x="180" y="280" textAnchor="middle" fill="#cbd5e1" className="font-display font-800" fontSize="13">
        Skyline Ramp Repaired & Certified!
      </text>
    </svg>
  );
}
