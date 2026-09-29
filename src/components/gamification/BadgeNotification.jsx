import React from 'react';

export function BadgeNotification({ badge, onClose }) {
  if (!badge) return null;

  return (
    <div className="fixed top-20 right-6 z-50 bg-[#160a36]/95 border-2 border-amber-400 rounded-2xl p-4 shadow-[0_0_30px_rgba(250,204,21,0.5)] flex items-center gap-3.5 fade-in-up max-w-sm">
      <div className="w-12 h-12 rounded-full bg-amber-400/20 border border-amber-400 flex items-center justify-center text-2xl shrink-0">
        {badge.emoji}
      </div>
      <div className="flex-1 text-left">
        <span className="text-[10px] font-black uppercase text-amber-400 tracking-wider block">
          🏆 BADGE UNLOCKED!
        </span>
        <h4 className="font-display font-900 text-white text-sm">
          {badge.name}
        </h4>
        <p className="text-[11px] text-slate-300 font-semibold leading-tight">
          {badge.description}
        </p>
      </div>
      <button
        onClick={onClose}
        className="text-slate-400 hover:text-white font-bold text-xs p-1"
      >
        ✕
      </button>
    </div>
  );
}
