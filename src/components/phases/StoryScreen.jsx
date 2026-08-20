import React, { useState, useEffect } from 'react';
import AngleDiagram from '../AngleDiagram';
import { audioManager } from '../../utils/audioManager';

const STORY_SLIDES = [
  {
    id: 1,
    title: "Ethan's Story",
    image: '/images/story_1.png',
    audioKey: 'story_1',
    quote: "Notice the straight baseline of the ground!",
    mascotMsg: "Let's inspect the ramp baseline! 🛹",
    text: "Meet Robo and Ethan! Today, Ethan is constructing a skateboard ramp. Notice how the ground forms a flat, straight line baseline beneath the ramp.",
    fallbackAudio: "Meet Robo and Ethan! Today, Ethan is building a skate ramp. Notice how the straight baseline of the ground forms a 180 degree angle."
  },
  {
    id: 2,
    title: "The 180° Golden Rule",
    image: '/images/story_2.png',
    audioKey: 'story_2',
    quote: "Angles on a straight line ALWAYS sum to 180°!",
    mascotMsg: "Remember this rule for every angle problem! 📐",
    text: "Whenever a straight line is divided into two or more angles by rays, the sum of all the angles on that line is ALWAYS equal to 180°!",
    fallbackAudio: "When a straight line is divided into two or more angles, the sum of all angles on that line is always equal to 180 degrees!"
  },
  {
    id: 3,
    title: "Worked Example: Finding x°",
    image: '/images/story_3.png',
    diagram: true,
    audioKey: 'story_3',
    quote: "180° - 120° = 60°",
    mascotMsg: "Subtract the known angle from 180°! 💡",
    text: "If one side of the ramp forms a known angle of 120°, we subtract 120° from 180° to find the missing angle x°: 180° - 120° = 60°!",
    fallbackAudio: "Let me show you how to calculate it! If one angle is 120 degrees, subtract 120 from 180 degrees. The unknown angle x is equal to 60 degrees."
  },
  {
    id: 4,
    title: "Simulation Lab Ready!",
    image: '/images/story_4.png',
    audioKey: 'story_4',
    quote: "Ready to explore live angle stations?",
    mascotMsg: "Let's test our skills in the lab! 🧪",
    text: "Awesome work! Now that you know that angles on a straight line add up to 180°, let's explore interactive simulations to build your intuition!",
    fallbackAudio: "Awesome! Now you know the golden rule: Angles on a straight line add up to 180 degrees. Let's try some interactive simulations!"
  }
];

export default function StoryScreen({ onNext }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = STORY_SLIDES[currentSlide];

  useEffect(() => {
    audioManager.playAudioKey(slide.audioKey, slide.fallbackAudio);
    return () => {
      audioManager.stop();
    };
  }, [currentSlide]);

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleNextSlide = () => {
    if (currentSlide < STORY_SLIDES.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onNext();
    }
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
      maxWidth: '1020px',
      margin: '0 auto',
      padding: '16px 16px',
      boxSizing: 'border-box',
    }}>
      {/* Progress Bar & Counter Header */}
      <div style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        flexShrink: 0,
        marginBottom: '10px',
      }}>
        {/* Progress track */}
        <div style={{
          flex: 1,
          height: '10px',
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
          borderRadius: '10px',
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${((currentSlide + 1) / STORY_SLIDES.length) * 100}%`,
            background: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)',
            borderRadius: '10px',
            transition: 'width 0.3s ease',
          }} />
        </div>
        {/* Step count */}
        <span style={{
          fontFamily: "'Fredoka One', Nunito, sans-serif",
          fontSize: 'clamp(18px, 2.6vh, 22px)',
          color: '#ffffff',
          fontWeight: 900,
          flexShrink: 0,
        }}>
          {currentSlide + 1} / {STORY_SLIDES.length}
        </span>
      </div>

      {/* Main Glass Card (Split 2-Column with Larger Image & Typography) */}
      <div style={{
        display: 'flex',
        width: '100%',
        backgroundColor: 'rgba(30, 20, 60, 0.72)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: '1.5px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '28px',
        padding: 'clamp(20px, 3vh, 32px)',
        gap: 'clamp(20px, 3vh, 32px)',
        boxSizing: 'border-box',
        boxShadow: '0 16px 48px rgba(0, 0, 0, 0.45)',
        flexShrink: 0,
        alignItems: 'center',
      }}>
        {/* Left Column — Scaled Story Graphic / Diagram Container */}
        <div style={{
          flex: '0 0 48%',
          borderRadius: '24px',
          overflow: 'hidden',
          backgroundColor: 'rgba(12, 4, 36, 0.75)',
          border: '2px solid rgba(255, 255, 255, 0.16)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 12px 32px rgba(0,0,0,0.4)',
          minHeight: 'clamp(260px, 38vh, 340px)',
          position: 'relative',
        }}>
          {slide.diagram ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
              <AngleDiagram
                segments={[
                  { deg: 120, label: '120°', unknown: false },
                  { deg: 60, label: 'x = 60°', unknown: true }
                ]}
                width={380}
                height={190}
              />
              <div style={{
                marginTop: '12px',
                padding: '8px 24px',
                borderRadius: '14px',
                backgroundColor: 'rgba(251, 191, 36, 0.25)',
                border: '1.5px solid rgba(251, 191, 36, 0.6)',
                color: '#fbbf24',
                fontFamily: "'Fredoka One', Nunito, sans-serif",
                fontSize: 'clamp(18px, 2.6vh, 22px)',
                fontWeight: 900,
              }}>
                180° - 120° = 60°
              </div>
            </div>
          ) : (
            <img
              src={slide.image}
              alt={slide.title}
              style={{
                width: '100%',
                height: '100%',
                maxHeight: '340px',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          )}
        </div>

        {/* Right Column — Details & Larger Grade 5 Typography */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 'clamp(14px, 2.2vh, 22px)',
        }}>
          {/* Story Title */}
          <h3 style={{
            fontFamily: "'Fredoka One', Nunito, sans-serif",
            fontSize: 'clamp(28px, 4.5vh, 38px)',
            fontWeight: 900,
            color: '#fbbf24',
            margin: 0,
            lineHeight: 1.2,
            textShadow: '0 2px 12px rgba(0,0,0,0.5)',
          }}>
            {slide.title}
          </h3>

          {/* Story Paragraph */}
          <p style={{
            fontFamily: "'Nunito', sans-serif",
            fontSize: 'clamp(20px, 3.1vh, 25px)',
            fontWeight: 900,
            color: '#ffffff',
            lineHeight: 1.5,
            margin: 0,
          }}>
            {slide.text}
          </p>

          {/* Highlight Quote Pill */}
          <div style={{
            backgroundColor: 'rgba(20, 14, 45, 0.9)',
            border: '2px solid rgba(251, 191, 36, 0.6)',
            borderRadius: '50px',
            padding: '12px 26px',
            textAlign: 'center',
            boxShadow: '0 0 24px rgba(251, 191, 36, 0.3)',
          }}>
            <span style={{
              fontFamily: "'Fredoka One', Nunito, sans-serif",
              fontSize: 'clamp(18px, 2.7vh, 22px)',
              fontWeight: 900,
              color: '#fbbf24',
              letterSpacing: '0.02em',
            }}>
              ✨ "{slide.quote}" ✨
            </span>
          </div>

          {/* Mascot Speech Bubble */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            marginTop: '4px',
          }}>
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              backgroundColor: '#fbbf24',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '30px',
              flexShrink: 0,
              boxShadow: '0 4px 16px rgba(251, 191, 36, 0.45)',
              border: '3px solid #ffffff',
            }}>
              🤖
            </div>
            <div style={{
              backgroundColor: '#ffffff',
              color: '#0f172a',
              borderRadius: '20px',
              padding: '12px 24px',
              fontFamily: "'Nunito', sans-serif",
              fontSize: 'clamp(17px, 2.5vh, 20px)',
              fontWeight: 900,
              boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
              position: 'relative',
            }}>
              {slide.mascotMsg}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        flexShrink: 0,
        marginTop: '14px',
      }}>
        {/* Back Button */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentSlide === 0}
          style={{
            padding: '14px 34px',
            borderRadius: '50px',
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            border: '1.5px solid rgba(255, 255, 255, 0.25)',
            color: currentSlide === 0 ? 'rgba(255,255,255,0.3)' : '#ffffff',
            fontFamily: "'Fredoka One', Nunito, sans-serif",
            fontSize: 'clamp(18px, 2.6vh, 21px)',
            fontWeight: 900,
            cursor: currentSlide === 0 ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          ← Back
        </button>

        {/* Pagination Dots */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {STORY_SLIDES.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrentSlide(i)}
              style={{
                width: i === currentSlide ? '16px' : '11px',
                height: i === currentSlide ? '16px' : '11px',
                borderRadius: '50%',
                backgroundColor: i === currentSlide ? '#fbbf24' : 'rgba(255, 255, 255, 0.35)',
                boxShadow: i === currentSlide ? '0 0 16px rgba(251, 191, 36, 0.8)' : 'none',
                transition: 'all 0.25s ease',
                cursor: 'pointer',
              }}
            />
          ))}
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={handleNextSlide}
          style={{
            padding: '14px 42px',
            borderRadius: '50px',
            background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
            border: 'none',
            color: '#0f172a',
            fontFamily: "'Fredoka One', Nunito, sans-serif",
            fontSize: 'clamp(19px, 2.8vh, 23px)',
            fontWeight: 900,
            boxShadow: '0 6px 22px rgba(245, 158, 11, 0.55)',
            cursor: 'pointer',
            transition: 'transform 0.15s ease, boxShadow 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 8px 28px rgba(245, 158, 11, 0.75)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'none';
            e.currentTarget.style.boxShadow = '0 6px 22px rgba(245, 158, 11, 0.55)';
          }}
        >
          {currentSlide === STORY_SLIDES.length - 1 ? 'Go to Simulation ➔' : 'Next ➔'}
        </button>
      </div>
    </div>
  );
}
