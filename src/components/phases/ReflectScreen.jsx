import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { WORLDS } from '../../data/worldsData';
import { audioManager } from '../../utils/audioManager';

export default function ReflectScreen({
  xp = 0,
  bestStreak = 0,
  worldResults = {},
  onReset
}) {
  const [reflectionText, setReflectionText] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    audioManager.playAudioKey('reflect_intro', "Fantastic work! You have completed the angle challenge. Reflect on what you learned today!");
  }, []);

  // Compute total stars earned out of 30
  const totalStars = Object.values(worldResults).reduce((sum, res) => sum + (res?.stars || 0), 0);

  const handleCompleteLesson = () => {
    if (reflectionText.trim().length < 10) return;

    setIsCompleted(true);
    confetti({ particleCount: 150, spread: 100, origin: { y: 0.4 } });
  };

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
      maxWidth: '960px',
      margin: '0 auto',
      padding: '16px 16px',
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}>
      {/* Main Glass Panel Frame */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        backgroundColor: 'rgba(30, 20, 60, 0.7)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1.5px solid rgba(255, 255, 255, 0.18)',
        borderRadius: '24px',
        padding: 'clamp(18px, 2.7vh, 28px)',
        gap: '18px',
        boxSizing: 'border-box',
        boxShadow: '0 14px 44px rgba(0, 0, 0, 0.45)',
        flexShrink: 0,
      }}>
        {/* Glowing Top Indicator Line */}
        <div style={{
          width: '64px',
          height: '5px',
          borderRadius: '10px',
          backgroundColor: '#38bdf8',
          boxShadow: '0 0 12px #38bdf8',
          alignSelf: 'center',
          flexShrink: 0,
        }} />

        {/* Header Title */}
        <h2 style={{
          fontFamily: "'Fredoka One', Nunito, sans-serif",
          fontSize: 'clamp(30px, 4.8vh, 44px)',
          fontWeight: 900,
          color: '#ffffff',
          margin: 0,
          textAlign: 'center',
          lineHeight: 1.1,
          letterSpacing: '0.01em',
          textShadow: '0 3px 12px rgba(0,0,0,0.5)',
          flexShrink: 0,
        }}>
          🏆 Reflect & Scoreboard
        </h2>

        {/* Top 3 Scoreboard Cards (Total XP, Stars, Best Streak) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          width: '100%',
        }}>
          {/* Card 1: Total XP */}
          <div style={{
            backgroundColor: 'rgba(20, 12, 48, 0.85)',
            border: '1.5px solid rgba(255, 255, 255, 0.18)',
            borderRadius: '20px',
            padding: '18px 14px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '26px', marginBottom: '4px' }}>✨</div>
            <div style={{
              fontFamily: "'Fredoka One', Nunito, sans-serif",
              fontSize: 'clamp(24px, 3.8vh, 34px)',
              fontWeight: 900,
              color: '#fbbf24',
              lineHeight: 1,
            }}>
              {xp}
            </div>
            <div style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: '14px',
              fontWeight: 900,
              color: '#cbd5e1',
              marginTop: '4px',
            }}>
              Total XP
            </div>
          </div>

          {/* Card 2: Stars */}
          <div style={{
            backgroundColor: 'rgba(20, 12, 48, 0.85)',
            border: '1.5px solid rgba(255, 255, 255, 0.18)',
            borderRadius: '20px',
            padding: '18px 14px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '26px', marginBottom: '4px' }}>⭐</div>
            <div style={{
              fontFamily: "'Fredoka One', Nunito, sans-serif",
              fontSize: 'clamp(24px, 3.8vh, 34px)',
              fontWeight: 900,
              color: '#fbbf24',
              lineHeight: 1,
            }}>
              {totalStars} / 30
            </div>
            <div style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: '14px',
              fontWeight: 900,
              color: '#cbd5e1',
              marginTop: '4px',
            }}>
              Stars
            </div>
          </div>

          {/* Card 3: Best Streak */}
          <div style={{
            backgroundColor: 'rgba(20, 12, 48, 0.85)',
            border: '1.5px solid rgba(255, 255, 255, 0.18)',
            borderRadius: '20px',
            padding: '18px 14px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '26px', marginBottom: '4px' }}>🔥</div>
            <div style={{
              fontFamily: "'Fredoka One', Nunito, sans-serif",
              fontSize: 'clamp(24px, 3.8vh, 34px)',
              fontWeight: 900,
              color: '#fbbf24',
              lineHeight: 1,
            }}>
              {bestStreak}
            </div>
            <div style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: '14px',
              fontWeight: 900,
              color: '#cbd5e1',
              marginTop: '4px',
            }}>
              Best Streak
            </div>
          </div>
        </div>

        {/* World Results Matrix Section */}
        <div style={{ width: '100%', textAlign: 'center' }}>
          <div style={{
            fontFamily: "'Fredoka One', Nunito, sans-serif",
            fontSize: '14px',
            fontWeight: 900,
            color: '#fbbf24',
            letterSpacing: '0.06em',
            marginBottom: '8px',
            textTransform: 'uppercase',
          }}>
            WORLD RESULTS
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(10, 1fr)',
            gap: '8px',
            width: '100%',
          }}>
            {WORLDS.map((w, idx) => {
              const res = worldResults[idx] || { stars: 0, attempted: false };
              return (
                <div
                  key={w.id}
                  style={{
                    backgroundColor: 'rgba(20, 12, 48, 0.85)',
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    borderRadius: '12px',
                    padding: '8px 4px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div style={{
                    fontFamily: "'Fredoka One', sans-serif",
                    fontSize: '13px',
                    fontWeight: 900,
                    color: '#ffffff',
                  }}>
                    W{idx + 1}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: res.attempted ? '#fbbf24' : '#64748b',
                    fontWeight: 900,
                    marginTop: '2px',
                  }}>
                    {res.attempted ? `${res.stars}★` : '—'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Translucent Divider Line */}
        <div style={{
          width: '100%',
          height: '1px',
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          margin: '2px 0',
        }} />

        {/* Student Reflection Prompt Section */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px',
          width: '100%',
        }}>
          <h3 style={{
            fontFamily: "'Fredoka One', Nunito, sans-serif",
            fontSize: 'clamp(18px, 2.6vh, 22px)',
            fontWeight: 900,
            color: '#ffffff',
            margin: 0,
            textAlign: 'center',
          }}>
            What did you learn about angles on a straight line? Explain it to Robo with an example!
          </h3>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            width: '100%',
          }}>
            {/* Robot Mascot Avatar Frame */}
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: '#fbbf24',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              flexShrink: 0,
              boxShadow: '0 4px 16px rgba(251, 191, 36, 0.5)',
              border: '2.5px solid #ffffff',
            }}>
              🤖
            </div>

            {/* Textarea Input Box */}
            <div style={{
              position: 'relative',
              flex: 1,
            }}>
              <textarea
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                disabled={isCompleted}
                placeholder="Dear Robo, angles on a straight line always sum to 180° because..."
                rows={3}
                style={{
                  width: '100%',
                  backgroundColor: 'rgba(15, 7, 42, 0.88)',
                  border: '1.5px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '18px',
                  padding: '14px 18px',
                  color: '#ffffff',
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: '15px',
                  fontWeight: 800,
                  boxSizing: 'border-box',
                  outline: 'none',
                  resize: 'none',
                }}
              />
              <div style={{
                position: 'absolute',
                bottom: '10px',
                right: '16px',
                fontSize: '12px',
                fontWeight: 900,
                color: reflectionText.length >= 10 ? '#4ade80' : '#94a3b8',
                fontFamily: "'Nunito', sans-serif",
              }}>
                {reflectionText.length} / 10 min chars
              </div>
            </div>
          </div>

          {/* Complete Lesson CTA Button */}
          <button
            type="button"
            onClick={handleCompleteLesson}
            disabled={reflectionText.trim().length < 10 || isCompleted}
            style={{
              padding: '14px 42px',
              borderRadius: '50px',
              background: isCompleted ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' : 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
              border: 'none',
              color: '#0f172a',
              fontFamily: "'Fredoka One', Nunito, sans-serif",
              fontSize: 'clamp(18px, 2.6vh, 22px)',
              fontWeight: 900,
              boxShadow: isCompleted ? '0 6px 20px rgba(34, 197, 94, 0.5)' : '0 6px 20px rgba(245, 158, 11, 0.5)',
              cursor: reflectionText.trim().length < 10 ? 'not-allowed' : 'pointer',
              opacity: reflectionText.trim().length < 10 && !isCompleted ? 0.5 : 1,
              transition: 'transform 0.15s ease, boxShadow 0.15s ease',
              marginTop: '4px',
            }}
          >
            {isCompleted ? 'Lesson Completed! 🎉' : 'Complete Lesson! 🎉'}
          </button>
        </div>
      </div>
    </div>
  );
}
