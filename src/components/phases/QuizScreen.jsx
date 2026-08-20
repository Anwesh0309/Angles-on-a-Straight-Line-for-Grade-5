import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import AngleDiagram from '../AngleDiagram';
import { WORLDS } from '../../data/worldsData';
import { generateWorldQuiz } from '../../utils/questionEngine';
import { audioManager } from '../../utils/audioManager';

export default function QuizScreen({ worldId, onFinishQuiz, onBackToWorlds }) {
  const world = WORLDS[worldId] || WORLDS[0];

  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  // Selected Option & Feedback Modal State
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    // Generate 10 fresh questions for this world run
    const quizData = generateWorldQuiz(worldId);
    setQuestions(quizData);
    setQIndex(0);
    setLives(3);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setQuizFinished(false);
  }, [worldId]);

  const currentQ = questions[qIndex];

  // Play ElevenLabs question narration MP3 for Voice ID Xb7hH8MSUJpSbSDYk0k2
  useEffect(() => {
    if (currentQ && currentQ.audioKey) {
      audioManager.playAudioKey(currentQ.audioKey);
    }
    return () => {
      audioManager.stop();
    };
  }, [qIndex, currentQ]);

  // Automatic 1-second timer to switch to the next question
  useEffect(() => {
    let timer;
    if (showFeedback) {
      timer = setTimeout(() => {
        handleNextQuestion();
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [showFeedback, qIndex, lives, score, isCorrect]);

  const handleSelectOption = (opt) => {
    if (showFeedback || quizFinished) return;

    setSelectedOption(opt);
    const correct = opt === currentQ.correct;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore(prev => prev + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);

      audioManager.playAudioKey('correct');
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
    } else {
      setStreak(0);
      const newLives = lives - 1;
      setLives(newLives);

      audioManager.playAudioKey('incorrect');
    }
  };

  const handleNextQuestion = () => {
    setShowFeedback(false);
    setSelectedOption(null);

    if (lives <= 0 || qIndex + 1 >= questions.length) {
      // Quiz finished
      setQuizFinished(true);
      const finalScore = score;
      const accuracy = (finalScore / questions.length) * 100;
      const passed = finalScore >= 4;
      let stars = 0;
      if (passed) {
        if (accuracy >= 90) stars = 3;
        else if (accuracy >= 70) stars = 2;
        else stars = 1;
        confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 } });
      }

      onFinishQuiz({
        worldId,
        score: finalScore,
        total: questions.length,
        accuracy,
        stars,
        bestStreak,
        passed,
        lostAllHearts: lives <= 0
      });
    } else {
      setQIndex(prev => prev + 1);
    }
  };

  if (!currentQ) return null;

  const progressPercent = Math.round(((qIndex) / questions.length) * 100);

  return (
    <div style={{
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      width: '100%',
      maxWidth: '1020px',
      margin: '0 auto',
      padding: '12px 16px',
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}>
      {/* Back to Worlds Button */}
      <button
        type="button"
        onClick={() => {
          if (score >= 4) {
            const accuracy = (score / questions.length) * 100;
            let stars = 1;
            if (accuracy >= 90) stars = 3;
            else if (accuracy >= 70) stars = 2;
            onFinishQuiz({
              worldId,
              score,
              total: questions.length,
              accuracy,
              stars,
              bestStreak,
              passed: true,
              lostAllHearts: false
            });
          } else {
            onBackToWorlds();
          }
        }}
        style={{
          position: 'absolute',
          left: '16px',
          top: '12px',
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          border: '1.5px solid rgba(255, 255, 255, 0.25)',
          borderRadius: '50px',
          padding: '6px 16px',
          color: '#ffffff',
          fontFamily: "'Fredoka One', Nunito, sans-serif",
          fontSize: '14px',
          fontWeight: 900,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          transition: 'all 0.15s ease',
        }}
      >
        ← Worlds
      </button>

      {/* 1. Top World Pill Badge */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        background: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
        borderRadius: '50px',
        padding: '8px 30px',
        fontSize: 'clamp(18px, 2.7vh, 22px)',
        fontFamily: "'Fredoka One', Nunito, sans-serif",
        fontWeight: 900,
        color: '#ffffff',
        boxShadow: '0 4px 18px rgba(244, 63, 94, 0.5)',
        flexShrink: 0,
      }}>
        <span>⭐</span>
        <span>{world.name}</span>
      </div>

      {/* 2. Stats Bar (Stars, Hearts/Lives, Streak) */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        maxWidth: '860px',
        margin: '8px 0',
        flexShrink: 0,
      }}>
        {/* Stars Badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: 'rgba(30, 20, 60, 0.7)',
          border: '2px solid rgba(255, 255, 255, 0.22)',
          borderRadius: '50px',
          padding: '6px 20px',
          color: '#fbbf24',
          fontFamily: "'Fredoka One', Nunito, sans-serif",
          fontSize: '18px',
          fontWeight: 900,
        }}>
          <span>⭐</span>
          <span>{score}</span>
        </div>

        {/* Lives (Red Hearts) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {[1, 2, 3].map((h) => (
            <span
              key={h}
              style={{
                fontSize: '28px',
                opacity: h <= lives ? 1 : 0.25,
                filter: h <= lives ? 'drop-shadow(0 2px 10px rgba(244, 63, 94, 0.7))' : 'none',
                transition: 'all 0.3s ease',
              }}
            >
              ❤️
            </span>
          ))}
        </div>

        {/* Streak Badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: 'rgba(30, 20, 60, 0.7)',
          border: '2px solid rgba(255, 255, 255, 0.22)',
          borderRadius: '50px',
          padding: '6px 20px',
          color: '#fb923c',
          fontFamily: "'Fredoka One', Nunito, sans-serif",
          fontSize: '18px',
          fontWeight: 900,
        }}>
          <span>🔥</span>
          <span>{streak}x</span>
        </div>
      </div>

      {/* 3. Question Progress Track Bar */}
      <div style={{
        width: '100%',
        maxWidth: '860px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 900, color: '#cbd5e1', fontFamily: "'Nunito', sans-serif" }}>
          <span>Question {qIndex + 1}/10</span>
          <span>{progressPercent}%</span>
        </div>
        <div style={{
          width: '100%',
          height: '10px',
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
          borderRadius: '10px',
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${((qIndex + 1) / questions.length) * 100}%`,
            background: 'linear-gradient(90deg, #c084fc 0%, #38bdf8 100%)',
            borderRadius: '10px',
            transition: 'width 0.3s ease',
          }} />
        </div>
      </div>

      {/* 4. Main Question Display Card Container */}
      <div style={{
        width: '100%',
        maxWidth: '860px',
        backgroundColor: 'rgba(28, 15, 69, 0.9)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: '2px solid rgba(255, 255, 255, 0.22)',
        borderRadius: '28px',
        padding: 'clamp(20px, 3vh, 30px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '18px',
        boxSizing: 'border-box',
        boxShadow: '0 18px 48px rgba(0, 0, 0, 0.5)',
        margin: '10px 0',
        flexShrink: 0,
      }}>
        {/* Yellow Header Pill Tag inside Card */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: '#fbbf24',
          borderRadius: '50px',
          padding: '8px 26px',
          color: '#0f172a',
          fontFamily: "'Fredoka One', Nunito, sans-serif",
          fontSize: '16px',
          fontWeight: 900,
          boxShadow: '0 4px 16px rgba(251, 191, 36, 0.5)',
          flexShrink: 0,
        }}>
          <span>+</span>
          <span>STRAIGHT LINE RULE</span>
        </div>

        {/* Center Problem Box with SVG Angle Diagram */}
        <div style={{
          width: '100%',
          backgroundColor: 'rgba(12, 5, 36, 0.9)',
          border: '2.5px solid rgba(56, 189, 248, 0.5)',
          borderRadius: '22px',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          boxSizing: 'border-box',
        }}>
          <AngleDiagram
            segments={currentQ.segments}
            width={440}
            height={185}
          />
          <p style={{
            fontFamily: "'Fredoka One', Nunito, sans-serif",
            fontSize: 'clamp(23px, 3.4vh, 29px)',
            fontWeight: 900,
            color: '#ffffff',
            margin: 0,
            textAlign: 'center',
            lineHeight: 1.35,
          }}>
            {currentQ.prompt}
          </p>
        </div>

        {/* 4 Multiple Choice Answer Option Cards (2x2 Grid) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
          width: '100%',
        }}>
          {currentQ.options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              disabled={showFeedback}
              onClick={() => handleSelectOption(opt)}
              style={{
                backgroundColor: 'rgba(25, 14, 63, 0.95)',
                border: '2.5px solid rgba(255, 255, 255, 0.22)',
                borderRadius: '20px',
                padding: '18px 16px',
                color: '#ffffff',
                fontFamily: "'Fredoka One', Nunito, sans-serif",
                fontSize: 'clamp(24px, 3.5vh, 32px)',
                fontWeight: 900,
                cursor: 'pointer',
                textAlign: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                if (!showFeedback) {
                  e.currentTarget.style.transform = 'scale(1.04)';
                  e.currentTarget.style.borderColor = '#fbbf24';
                  e.currentTarget.style.boxShadow = '0 10px 28px rgba(251, 191, 36, 0.5)';
                }
              }}
              onMouseLeave={(e) => {
                if (!showFeedback) {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.22)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.4)';
                }
              }}
            >
              x = {opt}°
            </button>
          ))}
        </div>
      </div>

      {/* Auto-Advancing 1-Second Feedback Pop-up Modal */}
      {showFeedback && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}>
          <div style={{
            width: '100%',
            maxWidth: '340px',
            backgroundColor: isCorrect ? '#22c55e' : '#ef4444',
            borderRadius: '32px',
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '12px',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
            transform: 'scale(1)',
            animation: 'popIn 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          }}>
            {/* Pop-up Emoji Icon */}
            <div style={{ fontSize: '58px', lineHeight: 1, filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.25))' }}>
              {isCorrect ? '🎉' : '🥺'}
            </div>

            {/* Pop-up Title */}
            <h3 style={{
              fontFamily: "'Fredoka One', Nunito, sans-serif",
              fontSize: '28px',
              fontWeight: 900,
              color: '#ffffff',
              margin: 0,
              letterSpacing: '0.02em',
              textShadow: '0 2px 10px rgba(0,0,0,0.35)',
            }}>
              {isCorrect ? 'Correct! 🎉' : 'Not quite!'}
            </h3>

            {/* Pop-up Subtitle / Worked Solution */}
            <p style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: '17px',
              fontWeight: 900,
              color: '#ffffff',
              margin: 0,
              lineHeight: 1.4,
              opacity: 0.95,
            }}>
              {isCorrect
                ? `180° - ${currentQ.segments[0].deg}° = ${currentQ.correct}°.`
                : `Correct order: 180° - ${currentQ.segments[0].deg}° = ${currentQ.correct}°.`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
