import React from 'react';

/**
 * TopNav (ProgressMap) Component
 */
export function TopNav({
  headerRef,
  phase,
  completed = {},
  muted,
  onToggleMute,
  onHome,
  onGoPhase,
  slideInfo
}) {
  const phases = [
    { num: '01', key: 'wonder', label: 'Wonder', icon: '🔍' },
    { num: '02', key: 'story', label: 'Story', icon: '📖' },
    { num: '03', key: 'simulate', label: 'Simulate', icon: '🧪' },
    { num: '04', key: 'practice', label: 'Practice', icon: '🎮' },
    { num: '05', key: 'reflect', label: 'Reflect', icon: '📝' }
  ];

  return (
    <header
      ref={headerRef}
      className="w-full fixed top-0 left-0 right-0 px-4 sm:px-6 py-3 flex flex-col items-center z-50 pointer-events-none"
    >
      {/* Top Navbar Main Row */}
      <div className="w-full max-w-7xl flex items-center justify-between pointer-events-none">
        {/* Top Left: Invisible balance spacer so center nav stays centered */}
        <div className="w-9 h-9 opacity-0 pointer-events-none" aria-hidden="true" />

        {/* Top Center: Capsule Progress Bar */}
        <nav
          className="pointer-events-auto bg-[#160a36]/90 border border-white/20 rounded-full px-2.5 sm:px-4 py-1.5 shadow-2xl backdrop-blur-md flex items-center gap-1 sm:gap-2"
          aria-label="Phase navigation"
        >
          {/* Home Button beside Wonder on the left */}
          <button
            onClick={onHome}
            className="px-2.5 sm:px-3.5 py-1.5 rounded-full font-display font-900 text-xs sm:text-sm flex items-center gap-1.5 text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 transition-all duration-200 cursor-pointer border border-transparent hover:border-white/20"
            title="Return to Home"
            aria-label="Home"
          >
            <span className="text-sm sm:text-base">🏠</span>
            <span className="tracking-tight font-black">Home</span>
          </button>

          {/* Separator between Home and Wonder */}
          <span className="w-2 sm:w-3 h-[1.5px] bg-white/25 shrink-0" />

          {phases.map((p, idx) => {
            const isActive = phase === p.key;
            const isDone = completed[p.key];

            return (
              <React.Fragment key={p.key}>
                {idx > 0 && <span className="w-2 sm:w-3 h-[1.5px] bg-white/25 shrink-0" />}

                <button
                  onClick={() => onGoPhase(p.key)}
                  className={`px-2.5 sm:px-3.5 py-1.5 rounded-full font-display font-900 text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#3b1c8c] text-white border-2 border-white shadow-[0_0_16px_rgba(255,255,255,0.45)] scale-105'
                      : 'bg-transparent text-slate-200 hover:text-white border border-transparent hover:border-white/10'
                  }`}
                  aria-current={isActive ? 'step' : undefined}
                >
                  {/* Number / Check Badge */}
                  <span
                    className={`w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-full text-[11px] sm:text-xs font-black flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-amber-400 text-slate-950 shadow-sm'
                        : isDone
                        ? 'bg-emerald-500 text-white font-black'
                        : 'bg-white/20 text-slate-100 font-bold'
                    }`}
                  >
                    {isDone && !isActive ? '✓' : p.num}
                  </span>

                  {/* Icon & Label */}
                  <span className="text-sm sm:text-base">{p.icon}</span>
                  <span className="hidden md:inline tracking-tight font-black">{p.label}</span>
                </button>
              </React.Fragment>
            );
          })}

          {/* Separator before Audio Toggle */}
          <span className="w-2 sm:w-3 h-[1.5px] bg-white/25 shrink-0" />

          {/* Audio Mute/Unmute Pill */}
          <button
            onClick={onToggleMute}
            className={`px-3 py-1.5 rounded-full font-display font-800 text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all duration-200 cursor-pointer border ${
              muted
                ? 'bg-rose-950/80 border-rose-400/50 text-rose-300'
                : 'bg-emerald-950/80 border-emerald-400/50 text-emerald-300'
            }`}
            title={muted ? 'Unmute Audio Narration' : 'Mute Audio Narration'}
            aria-label={muted ? 'Unmute Audio' : 'Mute Audio'}
          >
            <span className="text-sm">{muted ? '🔇' : '🔊'}</span>
            <span className="hidden sm:inline">{muted ? 'Muted' : 'Sound'}</span>
          </button>
        </nav>

        {/* Top Right: Reset/Close Pill */}
        <button
          onClick={onHome}
          title="Restart Module"
          aria-label="Restart Module"
          className="pointer-events-auto w-9 h-9 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-purple-400/40 text-white font-bold text-sm flex items-center justify-center shadow-lg transition-all duration-200 cursor-pointer hover:scale-105"
        >
          ✕
        </button>
      </div>

      {/* Centered Slide Progress Track Bar (During Story Phase) */}
      {slideInfo && (
        <div className="pointer-events-auto mt-2.5 w-full max-w-lg flex items-center gap-3 fade-in-up">
          <div className="flex-1 bg-white/15 h-2.5 rounded-full overflow-hidden shadow-inner border border-white/10">
            <div
              className="bg-amber-400 h-full rounded-full transition-all duration-300 shadow-[0_0_12px_rgba(250,204,21,0.8)]"
              style={{ width: `${(slideInfo.current / slideInfo.total) * 100}%` }}
            />
          </div>
          <span className="font-display font-900 text-xs sm:text-sm text-white shrink-0">
            {slideInfo.current} / {slideInfo.total}
          </span>
        </div>
      )}
    </header>
  );
}

// Named alias matching TRD
export const ProgressMap = TopNav;
