import React, { useEffect } from 'react';
import { WORLDS } from '../../data/worldsData';
import { audioManager } from '../../utils/audioManager';

export default function PracticeWorldSelect({ worldResults = {}, onSelectWorld }) {
  useEffect(() => {
    audioManager.playAudioKey('practice_intro', "Choose a world to test your knowledge! Earn stars, collect XP, and complete all 10 worlds.");
  }, []);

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
      padding: '16px 16px',
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}>
      {/* Header Titles */}
      <div style={{ textAlign: 'center', flexShrink: 0 }}>
        <h2 style={{
          fontFamily: "'Fredoka One', Nunito, sans-serif",
          fontSize: 'clamp(30px, 4.8vh, 46px)',
          fontWeight: 900,
          color: '#ffffff',
          margin: 0,
          lineHeight: 1.15,
          letterSpacing: '0.01em',
          textShadow: '0 4px 16px rgba(0,0,0,0.5)',
        }}>
          🎮 Practice — Choose Your World!
        </h2>
        <p style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: 'clamp(16px, 2.3vh, 20px)',
          fontWeight: 900,
          color: '#cbd5e1',
          margin: '6px 0 0 0',
        }}>
          Get at least 4 correct answers to unlock the next world! 🌟
        </p>
      </div>

      {/* 10-World Grid Layout (2 Rows x 5 Columns) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '14px',
        width: '100%',
        margin: '16px 0 0 0',
        flexShrink: 0,
      }}>
        {WORLDS.map((world, idx) => {
          // World 0 is unlocked by default. World N is unlocked if World N-1 was passed (score >= 4 and not lost all hearts).
          const prevRes = worldResults[idx - 1];
          const isUnlocked = idx === 0 || Boolean(prevRes && prevRes.passed && (prevRes.score >= 4));
          const result = worldResults[idx] || { stars: 0, score: 0, accuracy: 0, attempted: false, passed: false };
          const startQ = idx * 10 + 1;
          const endQ = (idx + 1) * 10;

          return (
            <div
              key={world.id}
              onClick={() => isUnlocked && onSelectWorld(world.id)}
              style={{
                position: 'relative',
                backgroundColor: isUnlocked ? 'rgba(30, 20, 60, 0.75)' : 'rgba(15, 8, 35, 0.55)',
                border: isUnlocked ? '2px solid rgba(255, 255, 255, 0.22)' : '1.5px dashed rgba(255, 255, 255, 0.12)',
                borderRadius: '20px',
                padding: '14px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                textAlign: 'center',
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                opacity: isUnlocked ? 1 : 0.55,
                transition: 'all 0.2s ease',
                boxShadow: isUnlocked ? '0 10px 28px rgba(0, 0, 0, 0.35)' : 'none',
                minHeight: '160px',
              }}
              onMouseEnter={(e) => {
                if (isUnlocked) {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.borderColor = '#fbbf24';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(251, 191, 36, 0.35)';
                }
              }}
              onMouseLeave={(e) => {
                if (isUnlocked) {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.22)';
                  e.currentTarget.style.boxShadow = '0 10px 28px rgba(0, 0, 0, 0.35)';
                }
              }}
            >
              {/* Lock Badge if Locked */}
              {!isUnlocked && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  right: '8px',
                  fontSize: '16px',
                }}>
                  🔒
                </div>
              )}

              {/* World Emoji Icon */}
              <div style={{ fontSize: '40px', margin: '2px 0', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.4))' }}>
                {world.icon}
              </div>

              {/* World Name & Question Range */}
              <div>
                <div style={{
                  fontFamily: "'Fredoka One', Nunito, sans-serif",
                  fontSize: 'clamp(15px, 2.2vh, 18px)',
                  fontWeight: 900,
                  color: '#ffffff',
                  lineHeight: 1.2,
                }}>
                  {world.name}
                </div>
                <div style={{
                  fontSize: '12px',
                  fontWeight: 800,
                  color: '#cbd5e1',
                  marginTop: '2px',
                }}>
                  Questions {startQ}–{endQ}
                </div>
              </div>

              {/* Status Indicator */}
              {!isUnlocked ? (
                <div style={{
                  fontSize: '11px',
                  color: '#fbbf24',
                  fontWeight: 900,
                  fontFamily: "'Fredoka One', sans-serif",
                  backgroundColor: 'rgba(251, 191, 36, 0.15)',
                  borderRadius: '10px',
                  padding: '3px 8px',
                  marginTop: '6px',
                }}>
                  Need 4+ in W{idx}
                </div>
              ) : (
                <div style={{
                  width: '100%',
                  marginTop: '8px',
                  padding: '6px 0',
                  borderRadius: '50px',
                  background: result.passed
                    ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
                    : 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
                  color: '#ffffff',
                  fontFamily: "'Fredoka One', Nunito, sans-serif",
                  fontSize: '13px',
                  fontWeight: 900,
                  boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                }}>
                  {result.passed ? (
                    <span>✓ PASSED ({result.score}/10)</span>
                  ) : (
                    <span>▶ PLAY WORLD</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
