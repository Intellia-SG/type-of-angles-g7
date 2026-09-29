import React, { useState } from 'react';

const SCENARIOS = [
  {
    id: 1,
    title: 'Report 1: Protractor Scale Slip',
    sub: 'Junior engineer recorded angle as 130° measuring from right baseline',
    reportedVal: '130°',
    actualVal: '50°',
    options: [
      { text: '50° (Used inner scale starting at 0° on the right baseline)', correct: true },
      { text: '90° (Assumed it must be a right angle)', correct: false },
      { text: '140° (Arithmetic miscalculation)', correct: false }
    ],
    explanation: 'The junior engineer read 130° from the outer scale (which starts from the left) instead of reading 50° from the inner scale that starts at 0° on the right baseline!'
  },
  {
    id: 2,
    title: 'Report 2: Straight Beam Sum Error',
    sub: 'Beam split into 65° and reported remaining angle as 125°',
    reportedVal: '125°',
    actualVal: '115°',
    options: [
      { text: '115° (Because 180° − 65° = 115°)', correct: true },
      { text: '25° (Subtracted from 90° instead of 180°)', correct: false },
      { text: '295° (Subtracted from 360° instead of 180°)', correct: false }
    ],
    explanation: '65° + 125° = 190°, which exceeds a straight line! The correct remaining angle is 180° − 65° = 115°.'
  }
];

export function InspectTheBlueprint({ onComplete }) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isStationDone, setIsStationDone] = useState(false);

  const scenario = SCENARIOS[scenarioIdx];

  const handleSelect = (opt) => {
    setSelectedOption(opt);
    if (opt.correct) {
      setIsStationDone(true);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-3 text-center select-none">
      {/* Top Header */}
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-center gap-2">
          <span className="text-xl">🕵️</span>
          <span className="text-amber-400 font-display font-900 text-sm sm:text-base uppercase tracking-wider">
            Station 4: Inspect the Blueprint (Error Detective)
          </span>
        </div>
        <p className="text-slate-200 text-xs sm:text-sm font-bold max-w-lg">
          A junior intern filed a flawed inspection report. Find the seeded mistake and choose the correct architectural fix!
        </p>
      </div>

      {/* Blueprint Inspection Card */}
      <div className="w-full max-w-lg bg-[#0e0624] border-2 border-rose-500/40 rounded-3xl p-5 shadow-inner flex flex-col items-center gap-3">
        <div className="w-full flex items-center justify-between">
          <span className="bg-rose-950 text-rose-300 border border-rose-400/50 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wide">
            ⚠ Seeded Mistake Detected
          </span>
          <span className="text-xs sm:text-sm text-slate-300 font-black">{scenario.title}</span>
        </div>

        {/* Visual Inspection Box */}
        <div className="w-full bg-[#180b38] border border-white/10 rounded-2xl p-4 flex flex-col items-center">
          <p className="text-slate-100 text-sm sm:text-base font-black mb-2.5">
            Inspection Log: "{scenario.sub}"
          </p>
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex flex-col items-center">
              <span className="text-xs sm:text-sm text-slate-400 font-black uppercase tracking-wider">Reported Value</span>
              <span className="text-rose-400 font-display font-900 text-3xl sm:text-4xl line-through">
                {scenario.reportedVal}
              </span>
            </div>
            <span className="text-2xl sm:text-3xl text-amber-400 font-black">➔</span>
            <div className="flex flex-col items-center">
              <span className="text-xs sm:text-sm text-slate-400 font-black uppercase tracking-wider">What Should It Be?</span>
              <span className="text-emerald-400 font-display font-900 text-3xl sm:text-4xl">
                {isStationDone ? scenario.actualVal : '?'}
              </span>
            </div>
          </div>
        </div>

        {/* 3 Options */}
        <div className="flex flex-col gap-2.5 w-full mt-2">
          {scenario.options.map((opt, idx) => {
            const isSelected = selectedOption === opt;
            return (
              <button
                key={idx}
                onClick={() => handleSelect(opt)}
                className={`w-full py-3.5 px-4 rounded-xl text-left font-display font-extrabold text-xs sm:text-sm transition cursor-pointer border ${
                  isSelected
                    ? opt.correct
                      ? 'bg-emerald-600 text-white border-emerald-300 shadow-lg'
                      : 'bg-rose-600 text-white border-rose-300 animate-shake'
                    : 'bg-[#150a32] hover:bg-[#201048] text-slate-100 border-white/15'
                }`}
              >
                {opt.text}
              </button>
            );
          })}
        </div>

        {/* Explanation upon correct selection */}
        {selectedOption && selectedOption.correct && (
          <div className="w-full bg-emerald-950/80 border border-emerald-400/50 rounded-xl p-3 text-xs sm:text-sm text-slate-200 font-bold text-left fade-in-up">
            <span className="text-emerald-300 font-black block mb-1">Inspector Note:</span>
            {scenario.explanation}
          </div>
        )}
      </div>

      {/* Completion Banner */}
      {isStationDone && (
        <div className="w-full max-w-md bg-emerald-950/90 border-2 border-emerald-400 rounded-2xl p-4 flex flex-col items-center gap-2 shadow-2xl fade-in-up mt-1">
          <span className="text-3xl">🎉</span>
          <p className="font-display font-900 text-emerald-300 text-base sm:text-lg">
            Blueprint Inspection Corrected!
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
