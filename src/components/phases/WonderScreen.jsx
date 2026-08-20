import React, { useEffect, useState } from 'react';
import { audioManager } from '../../utils/audioManager';

export default function WonderScreen({ onNext }) {
  const [angleVal, setAngleVal] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    audioManager.playAudioKey(
      'wonder',
      "Look at this straight line. One angle is 118 degrees, and the other is unknown. How can we find the missing angle  without using a protractor?"
    );
    return () => {
      audioManager.stop();
    };
  }, []);

  useEffect(() => {
    // Animate angle counter up to 118° for a fun interactive hook effect
    const interval = setInterval(() => {
      setAngleVal((prev) => {
        if (prev >= 118) {
          clearInterval(interval);
          setIsAnimating(false);
          return 118;
        }
        return prev + 2;
      });
    }, 15);
    return () => clearInterval(interval);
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
      maxWidth: '720px',
      margin: '0 auto',
      padding: '24px 16px',
      boxSizing: 'border-box',
    }}>
      {/* Centered Glass Card */}
      <div style={{
        width: '100%',
        backgroundColor: 'rgba(28, 15, 69, 0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1.5px solid rgba(255, 255, 255, 0.18)',
        borderRadius: '28px',
        padding: 'clamp(22px, 3.2vh, 34px) clamp(22px, 3.2vh, 38px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
        gap: '18px',
      }}>
        {/* Glowing Top Indicator Line */}
        <div style={{
          width: '64px',
          height: '5px',
          borderRadius: '10px',
          backgroundColor: '#c084fc',
          boxShadow: '0 0 12px #c084fc',
          flexShrink: 0,
        }} />

        {/* Title */}
        <h2 style={{
          fontFamily: "'Fredoka One', Nunito, sans-serif",
          fontSize: 'clamp(34px, 5.2vh, 50px)',
          fontWeight: 900,
          color: '#ffffff',
          margin: 0,
          textAlign: 'center',
          lineHeight: 1.1,
          letterSpacing: '0.01em',
          flexShrink: 0,
        }}>
          🔮 Wonder Hook
        </h2>

        {/* Mascot Robot */}
        <div style={{
          width: '68px',
          height: '68px',
          borderRadius: '50%',
          backgroundColor: '#1e1b4b',
          border: '3px solid #fbbf24',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '36px',
          boxShadow: '0 4px 16px rgba(251, 191, 36, 0.45)',
          flexShrink: 0,
        }}>
          🤖
        </div>

        {/* Inset Counter / Angle Display Box */}
        <div style={{
          width: '100%',
          backgroundColor: 'rgba(19, 9, 51, 0.85)',
          border: '2px dashed rgba(250, 204, 21, 0.5)',
          borderRadius: '20px',
          padding: 'clamp(16px, 2.4vh, 24px) 16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          boxSizing: 'border-box',
          flexShrink: 0,
        }}>
          <div style={{
            fontSize: 'clamp(38px, 6vh, 60px)',
            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))',
            lineHeight: 1,
          }}>
            📐
          </div>

          <div style={{
            fontFamily: "'Fredoka One', Nunito, sans-serif",
            fontSize: 'clamp(38px, 6vh, 62px)',
            fontWeight: 900,
            color: '#fbbf24',
            textShadow: '0 0 28px rgba(250, 204, 21, 0.65)',
            lineHeight: 1,
            textAlign: 'center',
          }}>
            {angleVal}° + x° = 180°!
          </div>

          <p style={{
            fontFamily: "'Fredoka One', Nunito, sans-serif",
            fontSize: 'clamp(14px, 2vh, 19px)',
            fontWeight: 900,
            color: '#c084fc',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            margin: 0,
            textAlign: 'center',
          }}>
            {isAnimating ? 'Measuring baseline angle...' : '✓ STRAIGHT LINE BASELINE!'}
          </p>
        </div>

        {/* Story / Hook Text */}
        <p style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: 'clamp(18px, 2.7vh, 24px)',
          fontWeight: 900,
          color: '#ffffff',
          textAlign: 'center',
          margin: 0,
          maxWidth: '640px',
          lineHeight: 1.45,
          flexShrink: 0,
        }}>
          One angle on a straight line is{' '}
          <strong style={{ color: '#fbbf24', fontSize: '1.2em', fontFamily: "'Fredoka One', Nunito, sans-serif", fontWeight: 900 }}>118°</strong>{' '}
          and the other is{' '}
          <strong style={{ color: '#fbbf24', fontSize: '1.2em', fontFamily: "'Fredoka One', Nunito, sans-serif", fontWeight: 900 }}>x°</strong>.
          How can we find the missing angle X without using a protractor?
        </p>

        {/* CTA Button */}
        <button
          type="button"
          onClick={onNext}
          style={{
            padding: '16px 48px',
            borderRadius: '50px',
            background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
            border: 'none',
            color: '#0f172a',
            fontFamily: "'Fredoka One', Nunito, sans-serif",
            fontSize: 'clamp(18px, 2.6vh, 23px)',
            fontWeight: 900,
            boxShadow: '0 6px 24px rgba(245, 158, 11, 0.55)',
            cursor: 'pointer',
            transition: 'transform 0.15s ease, boxShadow 0.15s ease',
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 8px 30px rgba(245, 158, 11, 0.75)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'none';
            e.currentTarget.style.boxShadow = '0 6px 24px rgba(245, 158, 11, 0.55)';
          }}
        >
          Discover the Story ➔
        </button>
      </div>
    </div>
  );
}
