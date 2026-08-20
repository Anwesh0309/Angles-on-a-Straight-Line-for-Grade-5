import React, { useState, useEffect } from 'react';
import AngleDiagram from '../AngleDiagram';
import { audioManager } from '../../utils/audioManager';

export default function SimulateScreen({ onNext }) {
  const [activeStation, setActiveStation] = useState(0);
  const [completedStations, setCompletedStations] = useState({ 0: false, 1: false, 2: false });

  // Station 1 State
  const [sliderAngle, setSliderAngle] = useState(118);

  // Station 2 State (Solve It trainer)
  const [quizProblemIdx, setQuizProblemIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [trainerFeedback, setTrainerFeedback] = useState(null);

  const TRAINER_PROBLEMS = [
    { known: 110, target: 70, label: 'Angle A = 110°' },
    { known: 135, target: 45, label: 'Angle A = 135°' },
    { known: 42, target: 138, label: 'Angle A = 42°' },
  ];

  // Station 3 State (Real World)
  const [selectedRealWorld, setSelectedRealWorld] = useState('ramp');
  const REAL_WORLD_DATA = {
    ramp: { name: 'Skate Ramp', icon: '🛹', known: 125, missing: 55, text: 'Ramp slope angle with the ground line.' },
    sign: { name: 'Street Sign', icon: '🚦', known: 95, missing: 85, text: 'Signpost ray angle on straight street pole.' },
    ladder: { name: 'Ladder', icon: '🪜', known: 112, missing: 68, text: 'Safety ladder angle resting against horizontal line.' },
    bridge: { name: 'Truss Bridge', icon: '🌉', known: 140, missing: 40, text: 'Support beam angle along bridge baseline.' },
  };

  useEffect(() => {
    audioManager.playAudioKey('simulate_intro', "Welcome to the Simulation Lab! Explore interactive angle stations to discover how angles fit together on a straight line.");
  }, [activeStation]);

  const handleStationChange = (stationId) => {
    setActiveStation(stationId);
  };

  const handleTrainerSubmit = (e) => {
    e.preventDefault();
    const currentProb = TRAINER_PROBLEMS[quizProblemIdx];
    const val = parseInt(userAnswer, 10);
    if (val === currentProb.target) {
      setTrainerFeedback({ correct: true, msg: `Correct! 180° - ${currentProb.known}° = ${currentProb.target}°!` });
      setCompletedStations((prev) => ({ ...prev, 1: true }));
    } else {
      setTrainerFeedback({ correct: false, msg: `Try again! Subtract ${currentProb.known}° from 180°.` });
    }
  };

  const handleNextTrainerProblem = () => {
    setUserAnswer('');
    setTrainerFeedback(null);
    if (quizProblemIdx < TRAINER_PROBLEMS.length - 1) {
      setQuizProblemIdx(quizProblemIdx + 1);
    } else {
      setQuizProblemIdx(0);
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
      maxWidth: '1080px',
      margin: '0 auto',
      padding: '12px 16px',
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}>
      {/* Centered Glass Panel Frame */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        backgroundColor: 'rgba(30, 20, 60, 0.78)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: '2px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '28px',
        padding: 'clamp(16px, 2.3vh, 24px) clamp(20px, 2.8vh, 30px)',
        gap: '14px',
        boxSizing: 'border-box',
        boxShadow: '0 18px 50px rgba(0, 0, 0, 0.5)',
        flexShrink: 0,
      }}>
        {/* Glowing Top Indicator Line */}
        <div style={{
          width: '72px',
          height: '6px',
          borderRadius: '10px',
          backgroundColor: '#38bdf8',
          boxShadow: '0 0 16px #38bdf8',
          alignSelf: 'center',
          flexShrink: 0,
        }} />

        {/* Section Heading */}
        <h2 style={{
          fontFamily: "'Fredoka One', Nunito, sans-serif",
          fontSize: 'clamp(32px, 4.8vh, 44px)',
          fontWeight: 900,
          color: '#ffffff',
          margin: 0,
          textAlign: 'center',
          lineHeight: 1.1,
          letterSpacing: '0.01em',
          textShadow: '0 3px 14px rgba(0,0,0,0.5)',
          flexShrink: 0,
        }}>
          🧪 Simulation Stations
        </h2>

        {/* Main Content Area (Sidebar Menu + Workspace Panel) */}
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '18px',
          width: '100%',
          alignItems: 'stretch',
        }}>
          {/* Station Navigation Sidebar */}
          <div style={{
            flex: '0 0 290px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}>
            {[
              { id: 0, title: 'Station 1: Explorer', icon: '📐' },
              { id: 1, title: 'Station 2: Solve It', icon: '📝' },
              { id: 2, title: 'Station 3: Real-World', icon: '🛹' }
            ].map((st) => {
              const isCompleted = completedStations[st.id];
              const isActive = activeStation === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => handleStationChange(st.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 'clamp(14px, 2.2vh, 20px) 18px',
                    borderRadius: '20px',
                    border: isActive ? '3px solid #38bdf8' : '2px solid rgba(255, 255, 255, 0.22)',
                    backgroundColor: isActive ? 'rgba(56, 189, 248, 0.35)' : 'rgba(30, 20, 60, 0.7)',
                    color: isActive ? '#ffffff' : '#f1f5f9',
                    fontWeight: 900,
                    fontSize: 'clamp(17px, 2.5vh, 20px)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.25s ease',
                    boxShadow: isActive ? '0 0 28px rgba(56, 189, 248, 0.55)' : 'none',
                    fontFamily: "'Fredoka One', Nunito, sans-serif"
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '30px' }}>{st.icon}</span>
                    <span>{st.title}</span>
                  </div>
                  <span style={{ fontSize: '22px' }}>{isCompleted ? '✅' : '🔓'}</span>
                </button>
              );
            })}

            {/* Go to Practice CTA */}
            <button
              type="button"
              onClick={onNext}
              style={{
                marginTop: 'auto',
                width: '100%',
                padding: '16px 20px',
                borderRadius: '50px',
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                border: 'none',
                color: '#0f172a',
                fontFamily: "'Fredoka One', Nunito, sans-serif",
                fontSize: 'clamp(18px, 2.7vh, 22px)',
                fontWeight: 900,
                boxShadow: '0 6px 22px rgba(245, 158, 11, 0.55)',
                cursor: 'pointer',
                transition: 'transform 0.15s ease, boxShadow 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.03)';
                e.currentTarget.style.boxShadow = '0 8px 26px rgba(245, 158, 11, 0.75)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 6px 22px rgba(245, 158, 11, 0.55)';
              }}
            >
              Go to Practice Phase! ➔
            </button>
          </div>

          {/* Right Workspace Glass Inset Panel */}
          <div style={{
            flex: 1,
            backgroundColor: 'rgba(15, 7, 42, 0.94)',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '24px',
            padding: '16px 22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxSizing: 'border-box',
            minHeight: '390px',
          }}>
            {/* STATION 1: ANGLE EXPLORER */}
            {activeStation === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontFamily: "'Fredoka One', sans-serif", color: '#38bdf8', fontSize: 'clamp(24px, 3.5vh, 32px)', fontWeight: 900, margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                    Station 1: Angle Explorer
                  </h3>
                  <span style={{ fontSize: '16px', color: '#cbd5e1', fontWeight: 900, fontFamily: "'Nunito', sans-serif" }}>
                    Drag slider to split 180°
                  </span>
                </div>

                {/* SVG Angle Diagram (Enlarged to 480x210) */}
                <div style={{ display: 'flex', justifyContent: 'center', backgroundColor: 'rgba(8, 3, 24, 0.85)', borderRadius: '18px', padding: '10px', border: '1.5px solid rgba(255, 255, 255, 0.16)' }}>
                  <AngleDiagram
                    segments={[
                      { deg: sliderAngle, label: `${sliderAngle}°`, unknown: false },
                      { deg: 180 - sliderAngle, label: `${180 - sliderAngle}°`, unknown: false }
                    ]}
                    width={480}
                    height={210}
                  />
                </div>

                {/* Interactive Slider */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'clamp(18px, 2.7vh, 23px)', fontWeight: 900, color: '#ffffff', fontFamily: "'Fredoka One', Nunito, sans-serif" }}>
                    <span>Angle A: <strong style={{ color: '#fbbf24', fontSize: '1.25em', textShadow: '0 0 14px rgba(251, 191, 36, 0.6)' }}>{sliderAngle}°</strong></span>
                    <span>Angle B: <strong style={{ color: '#38bdf8', fontSize: '1.25em', textShadow: '0 0 14px rgba(56, 189, 248, 0.6)' }}>{180 - sliderAngle}°</strong></span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="170"
                    value={sliderAngle}
                    onChange={(e) => {
                      setSliderAngle(parseInt(e.target.value, 10));
                      setCompletedStations((prev) => ({ ...prev, 0: true }));
                    }}
                    style={{ width: '100%', accentColor: '#fbbf24', cursor: 'pointer', height: '12px' }}
                  />
                </div>

                {/* Live Formula Callout Pill */}
                <div style={{
                  backgroundColor: 'rgba(56, 189, 248, 0.25)',
                  border: '2px solid rgba(56, 189, 248, 0.6)',
                  borderRadius: '50px',
                  padding: '12px 24px',
                  textAlign: 'center',
                  color: '#ffffff',
                  fontFamily: "'Fredoka One', Nunito, sans-serif",
                  fontSize: 'clamp(20px, 3vh, 26px)',
                  fontWeight: 900,
                  boxShadow: '0 0 24px rgba(56, 189, 248, 0.4)',
                }}>
                  {sliderAngle}° + {180 - sliderAngle}° = <span style={{ color: '#fbbf24', textShadow: '0 0 16px rgba(251, 191, 36, 0.7)' }}>180° ALWAYS!</span>
                </div>
              </div>
            )}

            {/* STATION 2: SOLVE IT MATH TRAINER */}
            {activeStation === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontFamily: "'Fredoka One', sans-serif", color: '#fb923c', fontSize: 'clamp(24px, 3.5vh, 32px)', fontWeight: 900, margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                    Station 2: Solve It Trainer
                  </h3>
                  <span style={{ fontSize: '16px', color: '#fbbf24', fontWeight: 900, fontFamily: "'Fredoka One', sans-serif" }}>
                    Problem {quizProblemIdx + 1} of 3
                  </span>
                </div>

                {/* SVG Angle Diagram (Enlarged to 460x200) */}
                <div style={{ display: 'flex', justifyContent: 'center', backgroundColor: 'rgba(8, 3, 24, 0.85)', borderRadius: '18px', padding: '10px', border: '1.5px solid rgba(255, 255, 255, 0.16)' }}>
                  <AngleDiagram
                    segments={[
                      { deg: TRAINER_PROBLEMS[quizProblemIdx].known, label: `${TRAINER_PROBLEMS[quizProblemIdx].known}°`, unknown: false },
                      { deg: TRAINER_PROBLEMS[quizProblemIdx].target, label: 'x°', unknown: true }
                    ]}
                    width={460}
                    height={200}
                  />
                </div>

                {/* Math Input Form */}
                <form onSubmit={handleTrainerSubmit} style={{ display: 'flex', gap: '16px', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontFamily: "'Fredoka One', sans-serif", color: '#ffffff', fontSize: 'clamp(22px, 3.3vh, 28px)', fontWeight: 900 }}>
                    180° - {TRAINER_PROBLEMS[quizProblemIdx].known}° = x° ➔ x =
                  </span>
                  <input
                    type="number"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder="?"
                    style={{
                      width: '110px',
                      padding: '10px',
                      borderRadius: '16px',
                      backgroundColor: '#0f172a',
                      border: '3.5px solid #fbbf24',
                      color: '#ffffff',
                      fontFamily: "'Fredoka One', sans-serif",
                      fontSize: '30px',
                      fontWeight: 900,
                      textAlign: 'center',
                      boxShadow: '0 0 20px rgba(251, 191, 36, 0.5)',
                    }}
                  />
                  <span style={{ fontFamily: "'Fredoka One', sans-serif", color: '#fbbf24', fontSize: '30px', fontWeight: 900 }}>°</span>

                  <button
                    type="submit"
                    style={{
                      padding: '12px 28px',
                      borderRadius: '18px',
                      backgroundColor: '#fb923c',
                      border: 'none',
                      color: '#ffffff',
                      fontFamily: "'Fredoka One', sans-serif",
                      fontSize: 'clamp(18px, 2.6vh, 22px)',
                      fontWeight: 900,
                      cursor: 'pointer',
                      boxShadow: '0 4px 18px rgba(251, 146, 60, 0.6)',
                    }}
                  >
                    Check!
                  </button>
                </form>

                {trainerFeedback && (
                  <div style={{
                    padding: '12px 20px',
                    borderRadius: '18px',
                    backgroundColor: trainerFeedback.correct ? 'rgba(74, 222, 128, 0.25)' : 'rgba(244, 63, 94, 0.25)',
                    border: trainerFeedback.correct ? '2px solid #4ade80' : '2px solid #f43f5e',
                    color: trainerFeedback.correct ? '#4ade80' : '#f43f5e',
                    fontFamily: "'Fredoka One', Nunito, sans-serif",
                    fontSize: 'clamp(17px, 2.5vh, 20px)',
                    fontWeight: 900,
                    textAlign: 'center',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                    <span>{trainerFeedback.msg}</span>
                    {trainerFeedback.correct && (
                      <button
                        type="button"
                        onClick={handleNextTrainerProblem}
                        style={{
                          backgroundColor: '#4ade80',
                          color: '#0f172a',
                          border: 'none',
                          borderRadius: '14px',
                          padding: '8px 20px',
                          fontFamily: "'Fredoka One', sans-serif",
                          fontSize: '17px',
                          fontWeight: 900,
                          cursor: 'pointer',
                        }}
                      >
                        Next Problem ➔
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* STATION 3: REAL-WORLD APPLICATIONS */}
            {activeStation === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontFamily: "'Fredoka One', sans-serif", color: '#c084fc', fontSize: 'clamp(24px, 3.5vh, 32px)', fontWeight: 900, margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                    Station 3: Real-World Scenarios
                  </h3>
                  <span style={{ fontSize: '16px', color: '#cbd5e1', fontWeight: 900, fontFamily: "'Nunito', sans-serif" }}>
                    Applied Geometry
                  </span>
                </div>

                {/* Sub Tabs */}
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                  {Object.keys(REAL_WORLD_DATA).map((key) => {
                    const rw = REAL_WORLD_DATA[key];
                    const isSel = selectedRealWorld === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setSelectedRealWorld(key);
                          setCompletedStations((prev) => ({ ...prev, 2: true }));
                        }}
                        style={{
                          padding: '10px 20px',
                          borderRadius: '18px',
                          border: isSel ? '3px solid #c084fc' : '1.5px solid rgba(255,255,255,0.22)',
                          backgroundColor: isSel ? 'rgba(192, 132, 252, 0.35)' : 'rgba(30, 20, 60, 0.7)',
                          color: '#ffffff',
                          fontFamily: "'Fredoka One', sans-serif",
                          fontSize: '17px',
                          fontWeight: 900,
                          cursor: 'pointer',
                          boxShadow: isSel ? '0 0 20px rgba(192, 132, 252, 0.5)' : 'none',
                        }}
                      >
                        {rw.icon} {rw.name}
                      </button>
                    );
                  })}
                </div>

                {/* Real World Diagram (Enlarged to 440x190) */}
                {(() => {
                  const rw = REAL_WORLD_DATA[selectedRealWorld];
                  return (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(8, 3, 24, 0.85)', borderRadius: '18px', padding: '10px', border: '1.5px solid rgba(255, 255, 255, 0.16)' }}>
                      <AngleDiagram
                        segments={[
                          { deg: rw.known, label: `${rw.known}°`, unknown: false },
                          { deg: rw.missing, label: `${rw.missing}°`, unknown: true }
                        ]}
                        width={440}
                        height={190}
                      />
                      <p style={{ margin: 0, fontSize: 'clamp(18px, 2.6vh, 22px)', color: '#ffffff', fontWeight: 900, fontFamily: "'Nunito', sans-serif", textAlign: 'center' }}>
                        {rw.text} — <span style={{ color: '#fbbf24', fontFamily: "'Fredoka One'", textShadow: '0 0 14px rgba(251, 191, 36, 0.65)' }}>180° - {rw.known}° = {rw.missing}°</span>
                      </p>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
