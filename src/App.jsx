import React, { useState, useEffect } from 'react';
import PhaseNav from './components/PhaseNav';
import IntroModal from './components/IntroModal';
import WonderScreen from './components/phases/WonderScreen';
import StoryScreen from './components/phases/StoryScreen';
import SimulateScreen from './components/phases/SimulateScreen';
import PracticeWorldSelect from './components/phases/PracticeWorldSelect';
import QuizScreen from './components/phases/QuizScreen';
import ReflectScreen from './components/phases/ReflectScreen';

export default function App() {
  const [activePhase, setActivePhase] = useState('wonder');
  const [introModalOpen, setIntroModalOpen] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedWorldId, setSelectedWorldId] = useState(null);

  const [sessionState, setSessionState] = useState({
    xp: 0,
    bestStreak: 0,
    worldResults: {},
    completedPhases: { wonder: true }
  });

  // Ensure fresh state on module entry
  useEffect(() => {
    handleResetSession();
  }, []);

  // Handle phase completion progression
  const handleNextPhase = (currentPhase, nextPhase) => {
    setSessionState((prev) => ({
      ...prev,
      completedPhases: {
        ...prev.completedPhases,
        [currentPhase]: true,
        [nextPhase]: true
      }
    }));
    setActivePhase(nextPhase);
    setSelectedWorldId(null);
  };

  // Handle World Quiz Completion
  const handleFinishQuiz = (quizResults) => {
    const { worldId, score, stars, bestStreak: streakInQuiz, passed } = quizResults;
    const earnedXp = score * 10;

    setSessionState((prev) => {
      const prevWorldRes = prev.worldResults[worldId] || { stars: 0, score: 0, passed: false };
      const maxStars = Math.max(prevWorldRes.stars, stars);
      const maxScore = Math.max(prevWorldRes.score || 0, score);
      const isPassed = prevWorldRes.passed || Boolean(passed) || maxScore >= 4;

      return {
        ...prev,
        xp: prev.xp + earnedXp,
        bestStreak: Math.max(prev.bestStreak, streakInQuiz),
        worldResults: {
          ...prev.worldResults,
          [worldId]: {
            stars: maxStars,
            score: maxScore,
            passed: isPassed,
            accuracy: (maxScore / 10) * 100,
            attempted: true
          }
        },
        completedPhases: {
          ...prev.completedPhases,
          practice: true
        }
      };
    });

    // Return to world select grid
    setSelectedWorldId(null);
  };

  // Reset Lesson Progress
  const handleResetSession = () => {
    setSessionState({
      xp: 0,
      bestStreak: 0,
      worldResults: {},
      completedPhases: { wonder: true }
    });
    setActivePhase('wonder');
    setSelectedWorldId(null);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      maxHeight: '100vh',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      background: 'radial-gradient(circle at 50% 40%, #3e167a 0%, #240b4c 55%, #13042c 100%)',
      color: '#ffffff',
      fontFamily: "'Nunito', sans-serif",
      userSelect: 'none',
      position: 'relative',
    }}>
      {/* Floating Ambient Background Watermark Numbers (Matching Reference Screenshot) */}
      <div className="bg-watermark-number" style={{ top: '8%', left: '7%', fontSize: '72px', transform: 'rotate(-12deg)' }}>100</div>
      <div className="bg-watermark-number" style={{ top: '65%', left: '10%', fontSize: '84px', transform: 'rotate(8deg)' }}>200</div>
      <div className="bg-watermark-number" style={{ top: '6%', right: '24%', fontSize: '96px', transform: 'rotate(5deg)' }}>500</div>
      <div className="bg-watermark-number" style={{ top: '22%', right: '11%', fontSize: '78px', transform: 'rotate(-15deg)' }}>347</div>
      <div className="bg-watermark-number" style={{ top: '48%', right: '7%', fontSize: '64px', transform: 'rotate(10deg)' }}>123</div>
      <div className="bg-watermark-number" style={{ bottom: '12%', right: '12%', fontSize: '110px', transform: 'rotate(-8deg)' }}>999</div>
      <div className="bg-watermark-number" style={{ top: '38%', left: '4%', fontSize: '90px', transform: 'rotate(-20deg)' }}>180°</div>
      <div className="bg-watermark-number" style={{ bottom: '18%', left: '22%', fontSize: '80px', transform: 'rotate(14deg)' }}>90°</div>

      {/* Intro Modal on first visit */}
      <IntroModal
        isOpen={introModalOpen}
        onClose={() => setIntroModalOpen(false)}
      />

      {/* Persistent Top Navigation Bar (Hidden during Intro Phase) */}
      {!introModalOpen && (
        <PhaseNav
          activePhase={activePhase}
          setActivePhase={(phase) => {
            setActivePhase(phase);
            setSelectedWorldId(null);
          }}
          onHome={() => {
            handleResetSession();
            setIntroModalOpen(true);
          }}
          completedPhases={sessionState.completedPhases}
          isMuted={isMuted}
          setIsMuted={setIsMuted}
          onReset={handleResetSession}
        />
      )}

      {/* Active Phase Display Container - Only mounted when Intro Modal is CLOSED so no background audio triggers */}
      {!introModalOpen && (
        <main style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          position: 'relative',
          zIndex: 1,
        }}>
          {activePhase === 'wonder' && (
            <WonderScreen onNext={() => handleNextPhase('wonder', 'story')} />
          )}

          {activePhase === 'story' && (
            <StoryScreen onNext={() => handleNextPhase('story', 'simulate')} />
          )}

          {activePhase === 'simulate' && (
            <SimulateScreen onNext={() => handleNextPhase('simulate', 'practice')} />
          )}

          {activePhase === 'practice' && (
            selectedWorldId === null ? (
              <PracticeWorldSelect
                worldResults={sessionState.worldResults}
                onSelectWorld={(worldId) => setSelectedWorldId(worldId)}
              />
            ) : (
              <QuizScreen
                worldId={selectedWorldId}
                onFinishQuiz={handleFinishQuiz}
                onBackToWorlds={() => setSelectedWorldId(null)}
              />
            )
          )}

          {activePhase === 'reflect' && (
            <ReflectScreen
              xp={sessionState.xp}
              bestStreak={sessionState.bestStreak}
              worldResults={sessionState.worldResults}
              onReset={handleResetSession}
            />
          )}
        </main>
      )}
    </div>
  );
}
