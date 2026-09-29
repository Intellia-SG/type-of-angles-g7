import React, { useState, useRef, useEffect } from 'react';
import { setMuted, isMuted } from './utils/audio.js';
import { useViewport } from './core/hooks/useViewport.js';
import { checkBadges } from './utils/badgeEngine.js';

import { TopNav } from './components/TopNav.jsx';
import { IntroScreen } from './components/IntroScreen.jsx';
import { WonderPhase } from './components/phases/WonderPhase.jsx';
import { StoryPhase } from './components/phases/StoryPhase.jsx';
import { SimulatePhase } from './components/phases/SimulatePhase.jsx';
import { KingdomMap } from './components/gamification/KingdomMap.jsx';
import { PlayPhase } from './components/phases/PlayPhase.jsx';
import { ReflectPhase, CelebrationScreen } from './components/phases/ReflectPhase.jsx';
import { BossBattleModal } from './components/quiz/BossBattleModal.jsx';
import { BadgeNotification } from './components/gamification/BadgeNotification.jsx';

export function App() {
  const headerRef = useRef(null);
  useViewport(headerRef);

  const [phase, setPhase] = useState('intro');
  const [muted, setMutedState] = useState(false);
  const [xp, setXp] = useState(0);
  const [worldResults, setWorldResults] = useState(Array(10).fill(null));
  const [activeWorld, setActiveWorld] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [done, setDone] = useState(false);
  const [storySlideInfo, setStorySlideInfo] = useState(null);

  // Gamification state
  const [unlockedBadges, setUnlockedBadges] = useState([]);
  const [currentBadgeNotice, setCurrentBadgeNotice] = useState(null);
  const [simStationsCompleted, setSimStationsCompleted] = useState([]);
  const [bossVictories, setBossVictories] = useState([]);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);

  // Active Boss Modal
  const [bossBattleWorld, setBossBattleWorld] = useState(null);

  const completed = {
    wonder: phase !== 'intro' && phase !== 'wonder',
    story: !['intro', 'wonder', 'story'].includes(phase),
    simulate: !['intro', 'wonder', 'story', 'simulate'].includes(phase),
    practice: worldResults.some(r => r != null && r > 0),
    reflect: done
  };

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);

  // Badge trigger verification
  const evaluateBadges = (stateOverrides = {}) => {
    const currentState = {
      unlockedBadges,
      totalCorrect,
      streak,
      bestStreak,
      simStationsCompleted,
      worldResults,
      bossVictories,
      totalAnswered,
      reflectCompleted: done,
      ...stateOverrides
    };

    const newBadges = checkBadges(currentState);
    if (newBadges.length > 0) {
      const newlyAdded = newBadges[0];
      setUnlockedBadges(prev => [...new Set([...prev, ...newBadges.map(b => b.id)])]);
      setCurrentBadgeNotice(newlyAdded);
    }
  };

  const toggleMute = () => {
    setMutedState(m => {
      const next = !m;
      setMuted(next);
      return next;
    });
  };

  const resetProgress = () => {
    setXp(0);
    setWorldResults(Array(10).fill(null));
    setStreak(0);
    setBestStreak(0);
    setDone(false);
    setStorySlideInfo(null);
    setActiveWorld(0);
    setUnlockedBadges([]);
    setSimStationsCompleted([]);
    setBossVictories([]);
    setTotalAnswered(0);
    setTotalCorrect(0);
  };

  const goPhase = (key) => {
    if (key !== 'story') setStorySlideInfo(null);
    if (key === 'practice') {
      setPhase('practice-worlds');
    } else {
      setPhase(key);
    }
  };

  const handleSimStationCompleted = (stIdx) => {
    setSimStationsCompleted(prev => {
      const updated = Array.from(new Set([...prev, stIdx]));
      evaluateBadges({ simStationsCompleted: updated });
      return updated;
    });
  };

  const handleAnswerLogged = ({ isCorrect, streak: currentStr, totalCorrect: totC }) => {
    setTotalAnswered(t => t + 1);
    if (isCorrect) {
      setTotalCorrect(c => c + 1);
      setStreak(currentStr);
      setBestStreak(b => Math.max(b, currentStr));
      evaluateBadges({
        totalCorrect: totC,
        streak: currentStr,
        totalAnswered: totalAnswered + 1
      });
    } else {
      setStreak(0);
    }
  };

  const finishQuiz = (idx, starsEarned) => {
    if (starsEarned != null) {
      setWorldResults(prev => {
        const next = [...prev];
        next[idx] = Math.max(next[idx] || 0, starsEarned);
        evaluateBadges({ worldResults: next });
        return next;
      });
    }
    setPhase('practice-worlds');
  };

  const handleBossVictory = (boss) => {
    setBossVictories(prev => {
      const updated = [...prev, boss.name];
      setXp(x => x + 50); // Boss bonus XP
      evaluateBadges({ bossVictories: updated });
      return updated;
    });
    setBossBattleWorld(null);
  };

  return (
    <div className="app-container w-screen h-[100dvh]">
      {/* Top Navbar */}
      {phase !== 'intro' && (
        <TopNav
          headerRef={headerRef}
          phase={phase.startsWith('practice') ? 'practice' : phase}
          completed={completed}
          muted={muted}
          onToggleMute={toggleMute}
          onHome={() => {
            resetProgress();
            setPhase('intro');
          }}
          onGoPhase={goPhase}
          slideInfo={phase === 'story' ? storySlideInfo : null}
        />
      )}

      {/* Floating Badge Notification */}
      {currentBadgeNotice && (
        <BadgeNotification
          badge={currentBadgeNotice}
          onClose={() => setCurrentBadgeNotice(null)}
        />
      )}

      {/* Boss Battle Modal */}
      {bossBattleWorld && (
        <BossBattleModal
          world={bossBattleWorld}
          muted={muted}
          onClose={() => setBossBattleWorld(null)}
          onVictory={handleBossVictory}
        />
      )}

      {/* Main Viewport Content Area */}
      <main
        className={`flex-1 min-h-0 flex flex-col relative overflow-hidden ${
          phase !== 'intro' ? 'main-content' : ''
        }`}
      >
        {phase === 'intro' && (
          <IntroScreen
            onBegin={() => {
              resetProgress();
              setPhase('wonder');
            }}
          />
        )}

        {phase === 'wonder' && (
          <WonderPhase
            muted={muted}
            onNext={() => setPhase('story')}
          />
        )}

        {phase === 'story' && (
          <StoryPhase
            muted={muted}
            onSlideChange={(current, total) => setStorySlideInfo({ current, total })}
            onDone={() => {
              setStorySlideInfo(null);
              setPhase('simulate');
            }}
          />
        )}

        {phase === 'simulate' && (
          <SimulatePhase
            muted={muted}
            onStationCompleted={handleSimStationCompleted}
            onNext={() => setPhase('practice-worlds')}
          />
        )}

        {phase === 'practice-worlds' && !done && (
          <KingdomMap
            worldResults={worldResults}
            unlockedBadges={unlockedBadges}
            onPlayWorld={(idx) => {
              setActiveWorld(idx);
              setPhase('practice-quiz');
            }}
            onFightBoss={(world) => setBossBattleWorld(world)}
            onGoReflect={() => setPhase('reflect')}
          />
        )}

        {phase === 'practice-quiz' && (
          <PlayPhase
            worldIndex={activeWorld}
            muted={muted}
            addXp={(n) => setXp(x => x + n)}
            onAnswerLogged={handleAnswerLogged}
            onFinish={finishQuiz}
          />
        )}

        {phase === 'reflect' && !done && (
          <ReflectPhase
            xp={xp}
            stars={totalStars}
            bestStreak={bestStreak}
            worldResults={worldResults}
            muted={muted}
            onComplete={() => {
              setDone(true);
              evaluateBadges({ reflectCompleted: true });
            }}
          />
        )}

        {done && (
          <CelebrationScreen
            xp={xp}
            stars={totalStars}
            muted={muted}
            onRestart={() => {
              resetProgress();
              setPhase('intro');
            }}
          />
        )}
      </main>
    </div>
  );
}
