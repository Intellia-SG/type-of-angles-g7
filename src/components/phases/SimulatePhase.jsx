import React, { useState, useEffect } from 'react';
import { FloatingSymbols } from '../shared/FloatingNumbers.jsx';
import { AngleOMeter } from '../simulations/AngleOMeter.jsx';
import { MatchTheBlueprint } from '../simulations/MatchTheBlueprint.jsx';
import { WireTheRooftopHub } from '../simulations/WireTheRooftopHub.jsx';
import { InspectTheBlueprint } from '../simulations/InspectTheBlueprint.jsx';
import { narrate, stopNarration } from '../../utils/audio.js';
import { simStationIntro } from '../../utils/narration.js';

const STATIONS = [
  {
    id: 1,
    icon: '🧭',
    name: 'Station 1: Angle-O-Meter',
    sub: 'Concept Discovery Lab',
    desc: 'Sweep the ray through all 5 angle classifications.',
    Comp: AngleOMeter
  },
  {
    id: 2,
    icon: '📐',
    name: 'Station 2: Match Blueprint',
    sub: 'Build-to-Target Challenge',
    desc: 'Rotate the ray to hit target angles within ±2°.',
    Comp: MatchTheBlueprint
  },
  {
    id: 3,
    icon: '🏗️',
    name: 'Station 3: Wire Hub',
    sub: 'Multi-Step Construction',
    desc: 'Calculate missing hub angles using straight lines and point sums.',
    Comp: WireTheRooftopHub
  },
  {
    id: 4,
    icon: '🕵️',
    name: 'Station 4: Error Detective',
    sub: 'Inspect the Blueprint',
    desc: 'Find the inspection report mistake and fix it.',
    Comp: InspectTheBlueprint
  }
];

export function SimulatePhase({ muted, onNext, onStationCompleted }) {
  const [stationIdx, setStationIdx] = useState(0);
  const [completedStations, setCompletedStations] = useState([false, false, false, false]);

  const currentStation = STATIONS[stationIdx];
  const StationComp = currentStation.Comp;

  useEffect(() => {
    if (!muted) narrate(simStationIntro(stationIdx), true);
    return () => stopNarration();
  }, [stationIdx, muted]);

  const handleStationDone = () => {
    const nextComp = [...completedStations];
    nextComp[stationIdx] = true;
    setCompletedStations(nextComp);
    if (onStationCompleted) onStationCompleted(stationIdx);

    if (stationIdx < STATIONS.length - 1) {
      setStationIdx(s => s + 1);
    } else {
      onNext();
    }
  };

  const nextStation = () => {
    if (stationIdx < STATIONS.length - 1) {
      setStationIdx(s => s + 1);
    } else {
      onNext();
    }
  };

  const prevStation = () => {
    if (stationIdx > 0) {
      setStationIdx(s => s - 1);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      {/* Main Simulation Stations Glass Card Container */}
      <div className="w-full max-w-6xl max-h-[96vh] sim-card bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Cyan Accent Bar */}
        <div className="sim-accent w-24 h-2 bg-cyan-400 rounded-full mb-2 shadow-[0_0_18px_rgba(56,189,248,0.85)] shrink-0" />

        {/* Card Header Title */}
        <div className="w-full flex items-center justify-between mb-2.5 shrink-0">
          <h2 className="sim-title font-display font-900 text-2xl sm:text-3xl text-white flex items-center gap-2">
            <span className="text-2xl sm:text-3xl">🧪</span>
            <span>Simulation Stations · Skyline Lab</span>
          </h2>
          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-cyan-300 bg-[#1e143c] px-3.5 py-1.5 rounded-full border border-cyan-400/30">
            <span>Station {stationIdx + 1} of 4</span>
          </div>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-5 w-full items-stretch flex-1 min-h-0 overflow-hidden">
          {/* Left Column: 4 Station Sidebar Tabs */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2.5 shrink-0">
            <div className="flex flex-col gap-2">
              {STATIONS.map((st, idx) => {
                const isActive = stationIdx === idx;
                const isDone = completedStations[idx];

                return (
                  <button
                    key={st.id}
                    onClick={() => setStationIdx(idx)}
                    className={`p-2.5 sm:p-3.5 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#3b1c8c] border-cyan-400 shadow-[0_0_20px_rgba(56,189,248,0.4)] scale-[1.02]'
                        : 'bg-[#180c3c]/80 hover:bg-[#25145b] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl sm:text-3xl">{st.icon}</span>
                      <div>
                        <div className="font-display font-900 text-white text-sm sm:text-lg leading-snug">
                          {st.name}
                        </div>
                        <div className="text-xs sm:text-sm font-extrabold text-cyan-300">
                          {st.sub}
                        </div>
                      </div>
                    </div>

                    <span className={`w-7 h-7 rounded-full text-xs sm:text-sm font-black flex items-center justify-center shrink-0 ${
                      isDone
                        ? 'bg-emerald-500 text-white'
                        : isActive
                        ? 'bg-cyan-400 text-slate-950 font-black'
                        : 'bg-white/15 text-slate-300'
                    }`}>
                      {isDone ? '✓' : idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Progress Summary */}
            <div className="bg-[#12072b] p-3 rounded-2xl border border-white/10 flex items-center justify-between">
              <span className="text-xs sm:text-sm font-bold text-slate-200">Lab Certification:</span>
              <span className="text-sm sm:text-base font-display font-900 text-amber-300">
                {completedStations.filter(Boolean).length} / 4 Completed
              </span>
            </div>
          </div>

          {/* Right Column: Active Station Activity Pane */}
          <div className="md:col-span-8 bg-[#100727]/90 border border-white/15 rounded-3xl p-3 sm:p-4 flex flex-col justify-between overflow-y-auto flex-1 min-h-0 sim-right">
            <div className="w-full my-auto flex flex-col items-center py-1">
              <StationComp onComplete={handleStationDone} />
            </div>

            {/* Footer Navigation */}
            <div className="w-full flex items-center justify-between pt-2.5 mt-2 border-t border-white/10 shrink-0 sim-foot">
              <button
                onClick={prevStation}
                disabled={stationIdx === 0}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-display font-bold text-xs sm:text-sm disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
              >
                ← Prev Station
              </button>

              <div className="flex items-center gap-2">
                {STATIONS.map((_, i) => (
                  <span
                    key={i}
                    className={`w-2.5 h-2.5 rounded-full ${
                      i === stationIdx
                        ? 'bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]'
                        : completedStations[i]
                        ? 'bg-emerald-400'
                        : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextStation}
                className="btn-gold text-xs sm:text-base px-6 py-2.5 font-900 flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <span>{stationIdx === STATIONS.length - 1 ? 'Go to Practice 🎮' : 'Next Station'}</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
