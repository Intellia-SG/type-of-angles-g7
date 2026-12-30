import React, { useState } from 'react';
import { narrate } from '../../utils/audio.js';
import { simFeedbackNarration, simSuccessNarration } from '../../utils/narration.js';
import { polarToCartesian, describeArc, classify } from '../../utils/angleMath.js';

/**
 * Station A: Rooftop Angle Spotter & Skate Ramp Calibrator
 * Aligned with Story Section A (5 Angle Families + Protractor Reading)
 *
 * Step 1: Select the 5 real-world angle structures directly on the Skyline Rooftop Park scene.
 * Step 2: Fix the failed 58° skate ramp down to 45° using a Dual-Scale Protractor.
 */

const SPOT_TARGETS = [
  {
    id: 'ramp',
    title: 'Skateboard Ramp',
    family: 'Acute Angle (< 90°)',
    degLabel: '45°',
    clue: 'Tap the structure that forms a sharp ACUTE angle (< 90°)',
    detail: 'A 45° skate ramp rises gently at less than a quarter turn!'
  },
  {
    id: 'pergola',
    title: 'Steel Pergola Corner',
    family: 'Right Angle (= 90°)',
    degLabel: '90°',
    clue: 'Tap the structure that forms a square RIGHT angle (= 90°)',
    detail: 'The vertical post meets the flat shade beam at an exact 90° square corner!'
  },
  {
    id: 'canopy',
    title: 'Solar Pavilion Roof',
    family: 'Obtuse Angle (90°–180°)',
    degLabel: '130°',
    clue: 'Tap the structure that opens wide as an OBTUSE angle (90°–180°)',
    detail: 'The wide V-shaped roof canopy opens to 130° — wider than 90°, less than 180°!'
  },
  {
    id: 'beam',
    title: 'Walkway Steel Beam',
    family: 'Straight Angle (= 180°)',
    degLabel: '180°',
    clue: 'Tap the structure that makes a flat STRAIGHT angle (= 180°)',
    detail: 'The level rooftop walkway beam runs completely straight across at 180°!'
  },
  {
    id: 'crane',
    title: 'Boom Crane Arm',
    family: 'Reflex Angle (> 180°)',
    degLabel: '235°',
    clue: 'Tap the structure that bends past horizontal into a REFLEX angle (> 180°)',
    detail: 'The crane boom swings past 180° all the way to 235° — a reflex angle!'
  }
];

export function StationARampAndFamilies({ onComplete, audioEnabled = true }) {
  const [step, setStep] = useState('spot'); // 'spot' | 'calibrate'
  const [targetIdx, setTargetIdx] = useState(0);
  const [foundIds, setFoundIds] = useState([]);
  const [spotFeedback, setSpotFeedback] = useState(null);

  // Step 2: Skate Ramp Calibration (58° -> 45°)
  const [rampAngle, setRampAngle] = useState(58);
  const [scaleCheck, setScaleCheck] = useState(null); // null | 'correct' | 'wrong'
  const [isCompleted, setIsCompleted] = useState(false);

  const currentTarget = SPOT_TARGETS[targetIdx];
  const allSpotted = foundIds.length === SPOT_TARGETS.length;
  const isRampSafe = Math.abs(rampAngle - 45) <= 1;

  const handleSceneItemClick = (itemId) => {
    if (allSpotted) return;

    if (itemId === currentTarget.id) {
      const nextFound = Array.from(new Set([...foundIds, itemId]));
      setFoundIds(nextFound);
      setSpotFeedback({
        ok: true,
        text: `✓ ${currentTarget.title} (${currentTarget.degLabel}) — ${currentTarget.detail}`
      });
      if (audioEnabled) narrate(simFeedbackNarration('spot-correct'), true);

      if (targetIdx < SPOT_TARGETS.length - 1) {
        setTimeout(() => {
          setTargetIdx((i) => i + 1);
        }, 700);
      }
    } else {
      const clicked = SPOT_TARGETS.find((t) => t.id === itemId);
      setSpotFeedback({
        ok: false,
        text: `That's the ${clicked?.title} (${clicked?.degLabel} — ${clicked?.family}). Look for: ${currentTarget.family}!`
      });
      if (audioEnabled) narrate(simFeedbackNarration('spot-wrong'), true);
    }
  };

  const handleAngleChange = (val) => {
    setRampAngle(Math.max(15, Math.min(165, val)));
  };

  const handleScaleAnswer = (isCorrect) => {
    setScaleCheck(isCorrect ? 'correct' : 'wrong');
    if (isCorrect && isRampSafe) {
      setIsCompleted(true);
      if (audioEnabled) narrate(simSuccessNarration(0), true);
    } else if (!isCorrect && audioEnabled) {
      narrate(simFeedbackNarration('spot-wrong'), true);
    }
  };

  const handleApproveRamp = () => {
    setIsCompleted(true);
    if (audioEnabled) narrate(simSuccessNarration(0), true);
    if (onComplete) onComplete();
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-hidden">
      {/* Top Mode Pills: Part 1 (Scene Spotter) vs Part 2 (Ramp Calibrator) */}
      <div className="flex items-center justify-between gap-2 bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3 py-1.5 shrink-0">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setStep('spot')}
            className={`px-3 py-1 rounded-xl text-xs font-display font-black transition cursor-pointer ${
              step === 'spot'
                ? 'bg-cyan-400 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            1. Spot 5 Angles ({foundIds.length}/5) {allSpotted ? '✓' : ''}
          </button>
          <button
            onClick={() => setStep('calibrate')}
            className={`px-3 py-1 rounded-xl text-xs font-display font-black transition cursor-pointer ${
              step === 'calibrate'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            2. Fix 58° Ramp → 45° {isCompleted ? '✓' : ''}
          </button>
        </div>

        <span className="text-[11px] font-bold text-cyan-300 hidden sm:inline">
          Aligned with Story A · Skyline Rooftop Park
        </span>
      </div>

      {/* ================= PART 1: INTERACTIVE ROOFTOP IMAGE SPOTTER ================= */}
      {step === 'spot' && (
        <div className="flex-1 min-h-0 flex flex-col justify-between gap-2 overflow-hidden">
          {/* Mission Prompt Bar */}
          <div className="bg-[#1b0e3d] border border-cyan-400/40 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 shrink-0">
            <span className="text-xs sm:text-sm font-display font-black text-amber-300">
              {allSpotted
                ? '🎉 All 5 Angle Families Spotted on Skyline Rooftop!'
                : `Mission ${targetIdx + 1}/5: ${currentTarget.clue}`}
            </span>
            {allSpotted && (
              <button
                onClick={() => setStep('calibrate')}
                className="btn-gold text-xs font-black py-1 px-4 rounded-full cursor-pointer shrink-0 animate-pulse"
              >
                Next: Fix Ramp →
              </button>
            )}
          </div>

          {/* Interactive High-Detail Real-World Architectural Scene SVG */}
          <div className="flex-1 min-h-0 bg-[#0b0420] border-2 border-purple-400/35 rounded-2xl overflow-hidden relative flex items-center justify-center">
            <svg viewBox="0 0 820 320" className="w-full h-full max-h-full" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="55%" stopColor="#1e1b4b" />
                  <stop offset="100%" stopColor="#312e81" />
                </linearGradient>
                <linearGradient id="deckGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id="woodGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#b45309" />
                </linearGradient>
                <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Sky & Sun */}
              <rect width="820" height="320" fill="url(#skyGrad)" />
              <circle cx="710" cy="58" r="28" fill="#fde047" opacity="0.22" />
              <circle cx="710" cy="58" r="18" fill="#facc15" opacity="0.85" />

              {/* Distant City Skyline Buildings */}
              <g opacity="0.45" fill="#1e1b4b" stroke="#475569" strokeWidth="1">
                <rect x="20" y="130" width="48" height="130" rx="3" />
                <rect x="78" y="95" width="56" height="165" rx="3" />
                <rect x="145" y="140" width="42" height="120" rx="3" />
                <rect x="260" y="108" width="60" height="152" rx="3" />
                <rect x="440" y="115" width="52" height="145" rx="3" />
                <rect x="595" y="88" width="65" height="172" rx="3" />
                <rect x="735" y="122" width="58" height="138" rx="3" />
              </g>
              {/* Lit city windows */}
              <g fill="#facc15" opacity="0.35">
                <rect x="90" y="110" width="8" height="10" /><rect x="106" y="110" width="8" height="10" />
                <rect x="90" y="128" width="8" height="10" /><rect x="106" y="146" width="8" height="10" />
                <rect x="275" y="124" width="9" height="12" /><rect x="292" y="124" width="9" height="12" />
                <rect x="612" y="104" width="10" height="12" /><rect x="630" y="124" width="10" height="12" />
              </g>

              {/* Rooftop Concrete Deck & Safety Railing */}
              <rect x="0" y="248" width="820" height="72" fill="url(#deckGrad)" />
              <line x1="0" y1="248" x2="820" y2="248" stroke="#64748b" strokeWidth="3" />
              {/* Railing posts */}
              <line x1="0" y1="224" x2="820" y2="224" stroke="#475569" strokeWidth="2.5" opacity="0.55" />
              {[40, 140, 240, 340, 440, 540, 640, 740].map((rx) => (
                <line key={rx} x1={rx} y1="224" x2={rx} y2="248" stroke="#475569" strokeWidth="2" opacity="0.55" />
              ))}

              {/* ---- 1. SKATEBOARD RAMP (ACUTE 45°) ---- */}
              <g
                onClick={() => handleSceneItemClick('ramp')}
                className="cursor-pointer group"
              >
                {/* Hitbox */}
                <rect x="18" y="128" width="155" height="122" fill="transparent" />
                {/* Ramp wooden structure */}
                <polygon
                  points="32,246 152,246 152,146"
                  fill="url(#woodGrad)"
                  stroke={foundIds.includes('ramp') ? '#4ade80' : '#fde047'}
                  strokeWidth={foundIds.includes('ramp') ? '3.5' : '2.5'}
                />
                {/* Steel coping lip & side bolts */}
                <line x1="32" y1="246" x2="152" y2="146" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
                <circle cx="146" cy="236" r="3" fill="#1e293b" />
                <circle cx="146" cy="196" r="3" fill="#1e293b" />
                {/* Glowing 45° angle arc */}
                <path d="M 82 246 A 50 50 0 0 0 70 214" fill="none" stroke="#38bdf8" strokeWidth="3.5" filter="url(#glowCyan)" />
                <rect x="38" y="114" width="106" height="22" rx="11" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="91" y="129" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="900">
                  {foundIds.includes('ramp') ? '✓ 45° Acute' : 'Skate Ramp'}
                </text>
              </g>

              {/* ---- 2. STEEL PERGOLA CORNER (RIGHT 90°) ---- */}
              <g
                onClick={() => handleSceneItemClick('pergola')}
                className="cursor-pointer"
              >
                <rect x="190" y="90" width="135" height="160" fill="transparent" />
                {/* Vertical post + Horizontal shade beam */}
                <rect x="210" y="115" width="14" height="131" fill="#94a3b8" rx="2" stroke="#e2e8f0" strokeWidth="1.5" />
                <rect x="210" y="115" width="106" height="14" fill="#94a3b8" rx="2" stroke="#e2e8f0" strokeWidth="1.5" />
                {/* Gusset bolts */}
                <circle cx="217" cy="122" r="3" fill="#facc15" />
                <circle cx="217" cy="238" r="3" fill="#475569" />
                {/* Right-angle square symbol */}
                <path
                  d="M 224 148 L 243 148 L 243 129"
                  fill="rgba(74, 222, 128, 0.25)"
                  stroke="#4ade80"
                  strokeWidth="3"
                />
                <rect x="206" y="84" width="114" height="22" rx="11" fill="#0f172a" stroke="#4ade80" strokeWidth="1.5" />
                <text x="263" y="99" textAnchor="middle" fill="#4ade80" fontSize="11" fontWeight="900">
                  {foundIds.includes('pergola') ? '✓ 90° Right' : 'Pergola Post'}
                </text>
              </g>

              {/* ---- 3. SOLAR PAVILION ROOF CANOPY (OBTUSE 130°) ---- */}
              <g
                onClick={() => handleSceneItemClick('canopy')}
                className="cursor-pointer"
              >
                <rect x="342" y="80" width="175" height="135" fill="transparent" />
                {/* Support column */}
                <rect x="424" y="140" width="12" height="106" fill="#64748b" />
                {/* Left wing horizontal, right wing angled up-left -> wide 130° obtuse opening */}
                <line x1="354" y1="140" x2="430" y2="140" stroke="#facc15" strokeWidth="7" strokeLinecap="round" />
                <line x1="430" y1="140" x2="486" y2="92" stroke="#facc15" strokeWidth="7" strokeLinecap="round" />
                {/* Solar cells grid look */}
                <line x1="364" y1="136" x2="420" y2="136" stroke="#38bdf8" strokeWidth="2.5" />
                <line x1="436" y1="134" x2="482" y2="95" stroke="#38bdf8" strokeWidth="2.5" />
                <circle cx="430" cy="140" r="5" fill="#fff" />
                {/* Wide Obtuse Arc */}
                <path d="M 388 140 A 42 42 0 0 1 462 112" fill="none" stroke="#facc15" strokeWidth="3.5" />
                <rect x="368" y="60" width="126" height="22" rx="11" fill="#0f172a" stroke="#facc15" strokeWidth="1.5" />
                <text x="431" y="75" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="900">
                  {foundIds.includes('canopy') ? '✓ 130° Obtuse' : 'Pavilion Canopy'}
                </text>
              </g>

              {/* ---- 4. WALKWAY STEEL BALANCE BEAM (STRAIGHT 180°) ---- */}
              <g
                onClick={() => handleSceneItemClick('beam')}
                className="cursor-pointer"
              >
                <rect x="290" y="250" width="260" height="58" fill="transparent" />
                {/* Flat steel beam with center pin */}
                <rect x="305" y="274" width="230" height="12" rx="6" fill="#a855f7" stroke="#e9d5ff" strokeWidth="2" />
                <circle cx="420" cy="280" r="5" fill="#facc15" />
                {/* 180° half-turn arc */}
                <path d="M 382 274 A 38 38 0 0 1 458 274" fill="none" stroke="#c084fc" strokeWidth="3" strokeDasharray="4 3" />
                <rect x="355" y="292" width="130" height="22" rx="11" fill="#0f172a" stroke="#c084fc" strokeWidth="1.5" />
                <text x="420" y="307" textAnchor="middle" fill="#c084fc" fontSize="11" fontWeight="900">
                  {foundIds.includes('beam') ? '✓ 180° Straight' : 'Walkway Beam'}
                </text>
              </g>

              {/* ---- 5. BOOM CRANE ARM (REFLEX 235°) ---- */}
              <g
                onClick={() => handleSceneItemClick('crane')}
                className="cursor-pointer"
              >
                <rect x="575" y="95" width="220" height="160" fill="transparent" />
                {/* Crane base */}
                <rect x="652" y="180" width="24" height="66" fill="#475569" rx="3" />
                {/* Lower horizontal arm & reflex bent arm */}
                <line x1="664" y1="180" x2="758" y2="180" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" />
                <line x1="664" y1="180" x2="612" y2="230" stroke="#f43f5e" strokeWidth="8" strokeLinecap="round" />
                <circle cx="664" cy="180" r="7" fill="#fff" stroke="#f43f5e" strokeWidth="2.5" />
                {/* Reflex >180° outer arc */}
                <path d="M 704 180 A 40 40 0 1 0 636 208" fill="none" stroke="#f43f5e" strokeWidth="3.5" />
                <rect x="605" y="122" width="132" height="22" rx="11" fill="#0f172a" stroke="#f43f5e" strokeWidth="1.5" />
                <text x="671" y="137" textAnchor="middle" fill="#f43f5e" fontSize="11" fontWeight="900">
                  {foundIds.includes('crane') ? '✓ 235° Reflex' : 'Roof Crane Arm'}
                </text>
              </g>
            </svg>
          </div>

          {/* Bottom Feedback & Progress Chips */}
          <div className="flex items-center justify-between gap-2 bg-[#120728]/95 border border-purple-400/30 rounded-xl px-3 py-1.5 shrink-0">
            <span className={`text-xs font-extrabold truncate ${spotFeedback?.ok ? 'text-emerald-300' : spotFeedback ? 'text-rose-300' : 'text-slate-300'}`}>
              {spotFeedback ? spotFeedback.text : 'Click directly on any rooftop object above to identify its angle family!'}
            </span>
            <div className="flex items-center gap-1 shrink-0">
              {SPOT_TARGETS.map((t) => (
                <span
                  key={t.id}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-black border ${
                    foundIds.includes(t.id)
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                      : 'bg-white/5 border-white/15 text-slate-400'
                  }`}
                >
                  {t.degLabel}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= PART 2: SKATE RAMP PROTRACTOR CALIBRATION ================= */}
      {step === 'calibrate' && (
        <div className="flex-1 min-h-0 flex flex-col justify-between gap-2 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 flex-1 min-h-0 overflow-hidden">
            {/* Left: Live Dual-Scale Protractor & Tilting Skate Ramp */}
            <div className="md:col-span-7 bg-[#0b0420] border-2 border-purple-400/35 rounded-2xl p-2 flex flex-col items-center justify-between overflow-hidden">
              <div className="w-full flex items-center justify-between text-xs px-2">
                <span className="font-bold text-cyan-300">🛹 Live Skate Ramp Protractor</span>
                <span className={`font-mono font-black px-2 py-0.5 rounded-full border ${
                  isRampSafe
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : 'bg-rose-500/20 border-rose-400 text-rose-300'
                }`}>
                  {rampAngle}° ({classify(rampAngle).toUpperCase()})
                </span>
              </div>

              <svg viewBox="0 0 320 185" className="w-full flex-1 min-h-0 max-h-[195px]">
                {(() => {
                  const cx = 160;
                  const cy = 152;
                  const r = 108;
                  const rampEnd = polarToCartesian(cx, cy, r + 10, rampAngle);
                  const ticks = [];
                  for (let a = 0; a <= 180; a += 10) {
                    const is30 = a % 30 === 0;
                    const pO = polarToCartesian(cx, cy, r, a);
                    const pI = polarToCartesian(cx, cy, r - (is30 ? 11 : 6), a);
                    const pTxtIn = polarToCartesian(cx, cy, r - 20, a);
                    const pTxtOut = polarToCartesian(cx, cy, r + 10, a);
                    ticks.push(
                      <g key={a}>
                        <line x1={pI.x} y1={pI.y} x2={pO.x} y2={pO.y} stroke="rgba(255,255,255,0.45)" strokeWidth={is30 ? 1.8 : 1} />
                        {is30 && (
                          <>
                            <text x={pTxtIn.x} y={pTxtIn.y} fontSize="8.5" textAnchor="middle" dominantBaseline="central" fill="#38bdf8" fontWeight="900">
                              {a}
                            </text>
                            <text x={pTxtOut.x} y={pTxtOut.y} fontSize="7.5" textAnchor="middle" dominantBaseline="central" fill="rgba(148,163,184,0.65)" fontWeight="700">
                              {180 - a}
                            </text>
                          </>
                        )}
                      </g>
                    );
                  }
                  const targetPt = polarToCartesian(cx, cy, r + 8, 45);
                  return (
                    <>
                      {/* Protractor semicircle */}
                      <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`} fill="rgba(30,20,60,0.75)" stroke="#38bdf8" strokeWidth="1.5" />
                      {ticks}
                      {/* Ground baseline (0° right) */}
                      <line x1={cx - r} y1={cy} x2={cx + r + 12} y2={cy} stroke="#4ade80" strokeWidth="2.5" />
                      {/* Target 45° Ghost Line */}
                      <line x1={cx} y1={cy} x2={targetPt.x} y2={targetPt.y} stroke="#facc15" strokeWidth="2.5" strokeDasharray="5 4" opacity="0.8" />
                      {/* Live Tilting Ramp Triangle */}
                      <polygon
                        points={`${cx},${cy} ${cx + 95},${cy} ${rampEnd.x},${rampEnd.y}`}
                        fill={isRampSafe ? 'rgba(74,222,128,0.22)' : 'rgba(244,63,94,0.22)'}
                      />
                      <line x1={cx} y1={cy} x2={rampEnd.x} y2={rampEnd.y} stroke={isRampSafe ? '#4ade80' : '#f43f5e'} strokeWidth="4.5" strokeLinecap="round" />
                      <path d={describeArc(cx, cy, 34, 0, rampAngle)} fill="none" stroke="#facc15" strokeWidth="3" />
                      <circle cx={cx} cy={cy} r="4.5" fill="#facc15" />
                    </>
                  );
                })()}
              </svg>

              {/* Slider + Precision Step Buttons */}
              <div className="w-full flex items-center gap-1.5 px-2 pb-1">
                <button onClick={() => handleAngleChange(rampAngle - 5)} className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-black cursor-pointer">−5°</button>
                <button onClick={() => handleAngleChange(rampAngle - 1)} className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-black cursor-pointer">−1°</button>
                <input
                  type="range"
                  min="15"
                  max="165"
                  value={rampAngle}
                  onChange={(e) => handleAngleChange(Number(e.target.value))}
                  className="flex-1 accent-amber-400 cursor-pointer h-2"
                  aria-label="Ramp angle slider"
                />
                <button onClick={() => handleAngleChange(rampAngle + 1)} className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-black cursor-pointer">+1°</button>
                <button onClick={() => handleAngleChange(rampAngle + 5)} className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-black cursor-pointer">+5°</button>
              </div>
            </div>

            {/* Right: Telemetry & Protractor Scale Check */}
            <div className="md:col-span-5 flex flex-col justify-between gap-2 overflow-hidden">
              <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col gap-1.5">
                <span className="text-xs font-display font-black text-amber-300 uppercase">Step 1: Lower Ramp to Safety Code (45° ±1°)</span>
                <div className="grid grid-cols-2 gap-1.5 text-center text-xs">
                  <div className="bg-black/30 rounded-xl p-1.5 border border-white/10">
                    <span className="text-[10px] text-slate-400 block">Inner Scale (Right 0°)</span>
                    <span className="font-mono font-black text-cyan-300 text-base">{rampAngle}°</span>
                  </div>
                  <div className="bg-black/30 rounded-xl p-1.5 border border-white/10">
                    <span className="text-[10px] text-slate-400 block">Outer Scale Trap</span>
                    <span className="font-mono font-black text-slate-400 text-base">{180 - rampAngle}°</span>
                  </div>
                </div>
                <p className={`text-[11px] font-extrabold text-center py-0.5 rounded-lg ${
                  isRampSafe ? 'text-emerald-300 bg-emerald-950/60' : 'text-rose-300 bg-rose-950/50'
                }`}>
                  {isRampSafe ? '✓ Safe 45° Incline Reached!' : `Adjust by ${Math.abs(rampAngle - 45)}° to reach 45°`}
                </p>
              </div>

              <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 flex flex-col justify-between gap-1.5 flex-1">
                <span className="text-xs font-display font-black text-amber-300">
                  Step 2: An intern read the 45° ramp as 135°. Why?
                </span>
                <button
                  onClick={() => handleScaleAnswer(true)}
                  className={`p-2 rounded-xl border text-left text-[11px] font-bold cursor-pointer transition ${
                    scaleCheck === 'correct'
                      ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                      : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                  }`}
                >
                  ✓ Read the outer scale starting from the wrong 0° side!
                </button>
                <button
                  onClick={() => handleScaleAnswer(false)}
                  className={`p-2 rounded-xl border text-left text-[11px] font-bold cursor-pointer transition ${
                    scaleCheck === 'wrong'
                      ? 'bg-rose-950/90 border-rose-400 text-rose-200'
                      : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                  }`}
                >
                  ✗ A 45° acute ramp is actually wider than 90°!
                </button>

                <button
                  disabled={!isRampSafe || scaleCheck !== 'correct'}
                  onClick={handleApproveRamp}
                  className="btn-gold text-xs font-black py-2 px-4 rounded-full w-full disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  Complete Station A ✓
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
