import React from 'react';
import { useSnakeGame } from '../hooks/useSnakeGame';

export function SnakeGame() {
  const { snake, food, gameOver, score, isPaused, resetGame, gridSize } = useSnakeGame();

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-dark-gray border-4 border-magenta shadow-[12px_12px_0px_#00ffff] transition-all duration-300 relative overflow-hidden">
      {/* Score Header */}
      <div className="w-full flex justify-between items-end mb-4 border-b-4 border-cyan pb-2">
        <h2 className="text-4xl font-bold text-cyan tracking-widest glitch-text" data-text="PROTOCOL: OROBOROS">
          PROTOCOL: OROBOROS
        </h2>
        <div 
          className="text-4xl text-magenta bg-black px-3 py-1 border-2 border-magenta glitch-text"
          data-text={`DATA: ${score.toString().padStart(4, '0')}`}
        >
          DATA: {score.toString().padStart(4, '0')}
        </div>
      </div>

      {/* Game Board */}
      <div 
        className="relative bg-black border-4 border-cyan"
        style={{
          width: `${gridSize * 20}px`,
          height: `${gridSize * 20}px`,
        }}
      >
        {/* Grid Lines */}
        <div 
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #00ffff 1px, transparent 1px), linear-gradient(to bottom, #00ffff 1px, transparent 1px)`,
            backgroundSize: `20px 20px`
          }}
        />

        {/* Food */}
        <div
          className="absolute bg-magenta animate-ping"
          style={{
            width: '20px',
            height: '20px',
            left: `${food.x * 20}px`,
            top: `${food.y * 20}px`,
          }}
        />
        <div
          className="absolute bg-magenta"
          style={{
            width: '20px',
            height: '20px',
            left: `${food.x * 20}px`,
            top: `${food.y * 20}px`,
          }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`absolute ${isHead ? 'bg-cyan z-10' : 'bg-cyan/80'}`}
              style={{
                width: '20px',
                height: '20px',
                left: `${segment.x * 20}px`,
                top: `${segment.y * 20}px`,
                border: '2px solid #000',
              }}
            />
          );
        })}

        {/* Overlays */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/95 flex flex-col items-center justify-center z-20 border-4 border-magenta">
            <h3 className="text-6xl font-bold text-magenta mb-2 glitch-text" data-text="FATAL_EXCEPTION">
              FATAL_EXCEPTION
            </h3>
            <p className="text-cyan mb-8 text-3xl">CYCLES_SURVIVED: {score}</p>
            <button
              onClick={resetGame}
              className="px-8 py-3 bg-black border-4 border-cyan text-cyan text-3xl hover:bg-cyan hover:text-black transition-colors"
            >
              &gt; EXECUTE_REBOOT
            </button>
          </div>
        )}

        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/90 flex items-center justify-center z-20">
            <h3 className="text-5xl font-bold text-cyan glitch-text" data-text="PROCESS_SUSPENDED">
              PROCESS_SUSPENDED
            </h3>
          </div>
        )}
      </div>

      {/* Controls Hint */}
      <div className="mt-6 text-magenta text-2xl flex gap-6 w-full justify-between">
        <span>INPUT: [W,A,S,D]</span>
        <span>HALT: [SPACE]</span>
      </div>
    </div>
  );
}
