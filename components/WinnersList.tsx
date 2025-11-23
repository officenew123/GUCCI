import React from 'react';
import { Winner } from '../types';
import { Button } from './Button';

interface WinnersListProps {
  winners: Winner[];
  onClear: () => void;
}

export const WinnersList: React.FC<WinnersListProps> = ({ winners, onClear }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <i className="fas fa-trophy text-yellow-400"></i>
          Pemenang
        </h2>
        {winners.length > 0 && (
          <Button onClick={onClear} variant="ghost" size="sm" className="text-xs text-rose-400 hover:text-rose-300">
            Hapus Semua
          </Button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide space-y-3">
        {winners.length === 0 ? (
          <div className="text-center py-10 text-slate-500">
            <i className="fas fa-ghost text-4xl mb-3 opacity-30"></i>
            <p>Belum ada pemenang.</p>
          </div>
        ) : (
          winners.slice().reverse().map((winner, idx) => (
            <div key={winner.id} className="bg-slate-700/50 border border-slate-600 rounded-xl p-3 flex items-center justify-between group hover:border-indigo-500/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold text-sm">
                  #{winners.length - idx}
                </div>
                <div>
                  <div className="font-bold text-slate-100">{winner.name}</div>
                  <div className="text-xs text-slate-400">
                    {winner.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};