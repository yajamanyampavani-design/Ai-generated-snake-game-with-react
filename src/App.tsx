import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan font-pixel flex flex-col items-center justify-center p-4 relative overflow-hidden uppercase">
      {/* Glitch Art Overlays */}
      <div className="scanlines" />
      <div className="static-noise" />
      
      {/* Header */}
      <header className="absolute top-6 left-8 z-10 screen-tear">
        <h1 className="text-5xl font-black tracking-widest text-magenta glitch-text" data-text="SYS.TERMINAL // V.1.0.4">
          SYS.TERMINAL // V.1.0.4
        </h1>
        <p className="text-cyan text-2xl mt-2 animate-pulse">STATUS: ONLINE // AWAITING_INPUT</p>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-6xl flex flex-col lg:flex-row items-start justify-center gap-16 z-10 mt-24">
        
        {/* Left/Top: Music Player */}
        <div className="w-full lg:w-1/3 flex justify-center lg:justify-end screen-tear" style={{animationDelay: '1.2s'}}>
          <MusicPlayer />
        </div>

        {/* Right/Bottom: Snake Game */}
        <div className="w-full lg:w-2/3 flex justify-center lg:justify-start screen-tear" style={{animationDelay: '2.7s'}}>
          <SnakeGame />
        </div>

      </main>
    </div>
  );
}
