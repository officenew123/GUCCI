import React from 'react';
import { GameState } from '../types';

interface DisplayBoardProps {
  displayedName: string;
  gameState: GameState;
  aiMessage?: string;
}

export const DisplayBoard: React.FC<DisplayBoardProps> = ({ displayedName, gameState, aiMessage }) => {
  const isWinner = gameState === GameState.WINNER_REVEALED;
  const isSpinning = gameState === GameState.SPINNING;

  return (
    <div className="relative w-full aspect-[16/9] md:aspect-[21/9] flex flex-col items-center justify-center mb-8 perspective-1000">
      {/* Background Glow */}
      <div className={`absolute inset-0 bg-indigo-600/20 blur-3xl rounded-full transition-all duration-500 ${isSpinning ? 'scale-110 opacity-50' : 'scale-100 opacity-20'}`}></div>

      {/* Main Card */}
      <div className={`
        relative z-10 w-full max-w-4xl bg-gradient-to-br from-slate-800 to-slate-900 
        border-2 ${isWinner ? 'border-yellow-400 shadow-[0_0_50px_rgba(250,204,21,0.3)]' : 'border-indigo-500/30 shadow-2xl'} 
        rounded-3xl flex flex-col items-center justify-center p-8 md:p-12 overflow-hidden transition-all duration-300
      `}>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50"></div>
        <div className="absolute bottom-0 right-0 p-4 opacity-10">
          <i className="fas fa-gem text-9xl text-white"></i>
        </div>

        {/* Status Label */}
        <div className="absolute top-6 text-sm font-bold tracking-widest text-indigo-400 uppercase">
          {isSpinning ? 'Mengacak...' : isWinner ? '🎉 Pemenang 🎉' : 'Siap Mengundi'}
        </div>

        {/* Main Name Display */}
        <h1 className={`
          font-black text-center transition-all duration-100
          ${isWinner ? 'text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-300 scale-110' : 'text-5xl md:text-7xl text-white'}
          ${isSpinning ? 'blur-[1px]' : ''}
        `}>
          {displayedName || "?"}
        </h1>

        {/* AI Message Area */}
        {isWinner && (
          <div className="mt-8 animate-fade-in-up">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 max-w-2xl text-center">
              <p className="text-lg md:text-xl text-indigo-200 italic font-medium">
                "{aiMessage || 'Selamat!'}"
              </p>
              <div className="flex justify-center mt-2 gap-1 text-yellow-400 text-xs">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};