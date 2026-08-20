import React, { useEffect } from 'react';
import { audioManager } from '../utils/audioManager';

export default function IntroModal({ isOpen, onClose }) {
  // Ensure NO audio narration plays in the Intro Phase strictly
  useEffect(() => {
    if (isOpen) {
      audioManager.stop();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Background floating angle numbers matching reference screenshot layout
  const bgNumbers = [
    { num: '54°', top: '8%', left: '8%', size: '36px' },
    { num: '180°', top: '14%', left: '5%', size: '54px' },
    { num: '91°', top: '5%', left: '22%', size: '48px' },
    { num: '11°', top: '8%', left: '25%', size: '26px' },
    { num: '66°', top: '6%', left: '27%', size: '34px' },
    { num: '90°', top: '4%', left: '35%', size: '32px' },
    { num: '64°', top: '4%', left: '52%', size: '36px' },
    { num: '30°', top: '6%', left: '66%', size: '34px' },
    { num: '69°', top: '4%', left: '69%', size: '26px' },
    { num: '180°', top: '8%', left: '72%', size: '56px' },
    { num: '90°', top: '8%', left: '91%', size: '52px' },
    { num: '347°', top: '20%', left: '82%', size: '46px' },
    { num: '123°', top: '50%', left: '90%', size: '36px' },
    { num: '999°', top: '75%', left: '85%', size: '60px' },
    { num: '200°', top: '62%', left: '12%', size: '44px' },
    { num: 'x°', top: '38%', left: '5%', size: '42px' },
  ];

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-around',
      height: '100vh',
      width: '100vw',
      padding: '0 16px',
      boxSizing: 'border-box',
      overflow: 'hidden',
      background: 'radial-gradient(circle at 50% 40%, #3e167a 0%, #240b4c 55%, #13042c 100%)',
    }}>
      {/* Background floating numbers */}
      <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}>
        {bgNumbers.map((b, i) => (
          <span
            key={i}
            style={{
              position: 'absolute',
              top: b.top,
              left: b.left,
              fontSize: b.size,
              fontFamily: "'Fredoka One', Nunito, sans-serif",
              fontWeight: 900,
              color: 'rgba(255, 255, 255, 0.1)',
              userSelect: 'none',
            }}
          >
            {b.num}
          </span>
        ))}

        {/* Top right close icon button */}
        <button
          type="button"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            backgroundColor: '#0284c7',
            border: 'none',
            color: '#ffffff',
            fontSize: '20px',
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(2, 132, 199, 0.4)',
            pointerEvents: 'auto',
          }}
          title="Close Modal"
        >
          ✕
        </button>
      </div>

      {/* Main Content (Z-Index 1 above floating numbers) */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-around',
        height: '100%',
        width: '100%',
        maxWidth: '760px',
        margin: '0 auto',
        padding: '16px 0',
        boxSizing: 'border-box',
      }}>

        {/* Top Curriculum Pill Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          border: '1.5px solid rgba(255, 255, 255, 0.28)',
          borderRadius: '50px',
          padding: '7px 24px',
          fontSize: 'clamp(15px, 2.2vh, 19px)',
          fontWeight: 900,
          color: '#ffffff',
          fontFamily: "'Nunito', sans-serif",
          flexShrink: 0,
        }}>
          <span>✨</span>
          <span>MOE Curriculum · Grade 5</span>
        </div>

        {/* Main Title */}
        <h1 style={{
          fontFamily: "'Fredoka One', Nunito, sans-serif",
          fontSize: 'clamp(40px, 6.5vh, 58px)',
          fontWeight: 900,
          color: '#ffffff',
          margin: 0,
          textAlign: 'center',
          lineHeight: 1.1,
          letterSpacing: '0.01em',
          textShadow: '0 4px 24px rgba(0,0,0,0.5)',
          flexShrink: 0,
        }}>
          Angles on a{' '}
          <span style={{ color: '#fbbf24', textShadow: '0 0 28px rgba(251,191,36,0.6)' }}>
            Straight Line
          </span>
        </h1>

        {/* Mascot Avatar & Speech Bubble */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '14px',
          flexShrink: 0,
        }}>
          {/* Circular Mascot Frame */}
          <div style={{
            width: '66px',
            height: '66px',
            borderRadius: '50%',
            backgroundColor: '#fbbf24',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '34px',
            boxShadow: '0 4px 18px rgba(251, 191, 36, 0.45)',
            border: '3px solid #ffffff',
            flexShrink: 0,
          }}>
            🤖
          </div>

          {/* White Speech Bubble */}
          <div style={{
            backgroundColor: '#ffffff',
            color: '#0f172a',
            borderRadius: '20px',
            padding: '12px 24px',
            fontFamily: "'Nunito', sans-serif",
            fontSize: 'clamp(16px, 2.4vh, 21px)',
            fontWeight: 900,
            boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
          }}>
            Ready for an angle adventure? 🎉
          </div>
        </div>

        {/* Sub-description Paragraph */}
        <p style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: 'clamp(18px, 2.7vh, 23px)',
          fontWeight: 900,
          color: '#ffffff',
          textAlign: 'center',
          margin: 0,
          maxWidth: '720px',
          lineHeight: 1.45,
          textShadow: '0 2px 10px rgba(0,0,0,0.4)',
          flexShrink: 0,
        }}>
          Join Robo and Ethan on a journey to find missing angles on a straight line that add up to 180° through stories, simulations, and fun practice challenges!
        </p>

        {/* YOUR LEARNING JOURNEY Glass Card */}
        <div style={{
          width: '100%',
          maxWidth: '680px',
          backgroundColor: 'rgba(40, 25, 80, 0.72)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1.5px solid rgba(255, 255, 255, 0.22)',
          borderRadius: '24px',
          padding: 'clamp(14px, 2vh, 20px) clamp(18px, 2.4vh, 28px)',
          boxSizing: 'border-box',
          boxShadow: '0 14px 40px rgba(0, 0, 0, 0.45)',
          flexShrink: 0,
        }}>
          <p style={{
            fontFamily: "'Fredoka One', Nunito, sans-serif",
            fontSize: 'clamp(14px, 2vh, 17px)',
            fontWeight: 900,
            color: '#fbbf24',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            textAlign: 'center',
            margin: '0 0 12px 0',
          }}>
            YOUR LEARNING JOURNEY
          </p>

          {/* Journey Steps Diagram */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            alignItems: 'center',
          }}>
            {/* Row 1: Wonder → Story → Simulate */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
            }}>
              {/* Wonder */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(192, 132, 252, 0.25)',
                  border: '2px solid #c084fc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                }}>
                  🔍
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: "'Fredoka One'", fontSize: 'clamp(15px, 2.2vh, 18px)', color: '#ffffff', fontWeight: 900 }}>Wonder</span>
                  <span style={{ fontSize: 'clamp(12px, 1.6vh, 13px)', color: '#cbd5e1', fontWeight: 800 }}>Spark curiosity</span>
                </div>
              </div>

              <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 900, fontSize: '18px' }}>→</span>

              {/* Story */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(251, 146, 60, 0.25)',
                  border: '2px solid #fb923c',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                }}>
                  📖
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: "'Fredoka One'", fontSize: 'clamp(15px, 2.2vh, 18px)', color: '#ffffff', fontWeight: 900 }}>Story</span>
                  <span style={{ fontSize: 'clamp(12px, 1.6vh, 13px)', color: '#cbd5e1', fontWeight: 800 }}>Hear the tale</span>
                </div>
              </div>

              <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 900, fontSize: '18px' }}>→</span>

              {/* Simulate */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(56, 189, 248, 0.25)',
                  border: '2px solid #38bdf8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                }}>
                  🧪
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: "'Fredoka One'", fontSize: 'clamp(15px, 2.2vh, 18px)', color: '#ffffff', fontWeight: 900 }}>Simulate</span>
                  <span style={{ fontSize: 'clamp(12px, 1.6vh, 13px)', color: '#cbd5e1', fontWeight: 800 }}>Explore & discover</span>
                </div>
              </div>
            </div>

            {/* Row 2: Practice → Reflect */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px',
            }}>
              {/* Practice */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(74, 222, 128, 0.25)',
                  border: '2px solid #4ade80',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                }}>
                  🎮
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: "'Fredoka One'", fontSize: 'clamp(15px, 2.2vh, 18px)', color: '#ffffff', fontWeight: 900 }}>Practice</span>
                  <span style={{ fontSize: 'clamp(12px, 1.6vh, 13px)', color: '#cbd5e1', fontWeight: 800 }}>Test your skills</span>
                </div>
              </div>

              <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 900, fontSize: '18px' }}>→</span>

              {/* Reflect */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(129, 140, 248, 0.25)',
                  border: '2px solid #818cf8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                }}>
                  📋
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: "'Fredoka One'", fontSize: 'clamp(15px, 2.2vh, 18px)', color: '#ffffff', fontWeight: 900 }}>Reflect</span>
                  <span style={{ fontSize: 'clamp(12px, 1.6vh, 13px)', color: '#cbd5e1', fontWeight: 800 }}>What did you learn?</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          type="button"
          onClick={onClose}
          style={{
            padding: '16px 52px',
            borderRadius: '50px',
            background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
            border: 'none',
            color: '#0f172a',
            fontFamily: "'Fredoka One', Nunito, sans-serif",
            fontSize: 'clamp(20px, 2.8vh, 24px)',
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
          🚀 Begin Your Journey!
        </button>

        {/* Bottom 3 Feature Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '14px',
          width: '100%',
          maxWidth: '640px',
          flexShrink: 0,
        }}>
          {[
            { icon: '📐', label: 'Angle Basics', sub: '180° straight lines' },
            { icon: '🧱', label: 'Simulations', sub: 'Interactive labs' },
            { icon: '🏆', label: '10 Game Worlds', sub: 'XP & awards' },
          ].map((f, i) => (
            <div
              key={i}
              style={{
                backgroundColor: 'rgba(40, 25, 80, 0.65)',
                border: '1.5px solid rgba(255, 255, 255, 0.18)',
                borderRadius: '18px',
                padding: '12px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
              }}
            >
              <div style={{ fontSize: '26px' }}>{f.icon}</div>
              <div style={{
                fontFamily: "'Fredoka One', Nunito, sans-serif",
                fontSize: 'clamp(14px, 2.1vh, 17px)',
                fontWeight: 900,
                color: '#ffffff',
              }}>
                {f.label}
              </div>
              <div style={{
                fontSize: 'clamp(12px, 1.6vh, 13px)',
                color: '#cbd5e1',
                fontWeight: 800,
              }}>
                {f.sub}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
