import React from 'react';
import { Home, Volume2, VolumeX, CheckCircle2 } from 'lucide-react';
import { audioManager } from '../utils/audioManager';

const PHASES = [
  { id: 'wonder', num: '01', name: 'Wonder', icon: '🔮' },
  { id: 'story', num: '02', name: 'Story', icon: '📖' },
  { id: 'simulate', num: '03', name: 'Simulate', icon: '🧪' },
  { id: 'practice', num: '04', name: 'Practice', icon: '🎮' },
  { id: 'reflect', num: '05', name: 'Reflect', icon: '📝' }
];

export default function PhaseNav({
  activePhase,
  setActivePhase,
  completedPhases = {},
  isMuted,
  setIsMuted,
  onReset,
  onHome
}) {
  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioManager.setMuted(nextMuted);
  };

  return (
    <header className="w-full bg-transparent border-none px-4 py-3 flex items-center justify-between z-30 shrink-0 select-none h-16 relative">
      {/* Left: Home Button */}
      <div className="flex items-center gap-3">
        <button
          onClick={onHome || (() => setActivePhase('wonder'))}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-900/70 hover:bg-indigo-800 border border-indigo-500/40 text-indigo-200 font-extrabold text-sm sm:text-base transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-md"
          title="Return to Intro Phase"
        >
          <Home className="w-5 h-5 text-amber-400" />
          <span className="font-black">Home</span>
        </button>
      </div>

      {/* Center: Phase Navigation Capsule containing Phase Pills + Mute Button beside nav bar */}
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#130833]/90 border border-purple-500/35 backdrop-blur-md shadow-lg">
        <nav className="flex items-center gap-1.5 sm:gap-2.5">
          {PHASES.map((phase) => {
            const isActive = activePhase === phase.id;
            const isDone = completedPhases[phase.id];

            return (
              <button
                key={phase.id}
                onClick={() => setActivePhase(phase.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-black transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md shadow-amber-500/30 scale-105 border border-amber-300'
                    : isDone
                    ? 'bg-indigo-950/80 text-emerald-400 border border-emerald-500/40 hover:bg-indigo-900/80'
                    : 'bg-slate-900/60 text-slate-200 border border-slate-700/60 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                {isDone && !isActive ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <span className="font-black">{phase.num}</span>
                )}
                <span className="text-base">{phase.icon}</span>
                <span className="hidden md:inline font-black">{phase.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Translucent Separator Dot */}
        <span className="text-purple-400/40 text-sm font-black px-1">—</span>

        {/* Mute Button directly beside 05 Reflect inside the center nav capsule bar */}
        <button
          onClick={toggleMute}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
            isMuted
              ? 'bg-rose-950/80 text-rose-300 border border-rose-500/50'
              : 'bg-purple-900/60 text-purple-200 border border-purple-500/40 hover:bg-purple-800/80'
          }`}
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
          <span>{isMuted ? 'Muted' : 'Sound'}</span>
        </button>
      </div>

      {/* Right: Close X Button */}
      <div className="flex items-center gap-2">
        <button
          onClick={onHome}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-indigo-900/70 hover:bg-indigo-800 border border-indigo-500/40 text-indigo-200 font-black text-base sm:text-lg flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95 shadow-md"
          title="Return to Intro Phase"
        >
          ✕
        </button>
      </div>
    </header>
  );
}
