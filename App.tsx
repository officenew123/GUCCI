import React, { useState, useEffect, useRef, useCallback } from 'react';
import { InputSection } from './components/InputSection';
import { DisplayBoard } from './components/DisplayBoard';
import { WinnersList } from './components/WinnersList';
import { Button } from './components/Button';
import { Participant, Winner, GameState } from './types';
import { generateWinnerMessage } from './services/geminiService';

const App: React.FC = () => {
  // State
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [winners, setWinners] = useState<Winner[]>([]);
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [displayedName, setDisplayedName] = useState<string>('');
  const [currentAiMessage, setCurrentAiMessage] = useState<string>('');
  const [removeWinner, setRemoveWinner] = useState<boolean>(true);
  const [topic, setTopic] = useState<string>(''); // Implicitly tracked for AI context if needed

  // Refs for animation loop
  const spinIntervalRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  // Initialize with some data for demo
  useEffect(() => {
    // Optional: could initialize local storage here
  }, []);

  const handleUpdateList = useCallback((names: string[]) => {
    const newParticipants = names.map(name => ({
      id: Math.random().toString(36).substr(2, 9),
      name
    }));
    setParticipants(newParticipants);
    if (names.length > 0 && gameState === GameState.IDLE) {
      setDisplayedName(newParticipants[0].name);
    }
  }, [gameState]);

  const startSpin = useCallback(() => {
    if (participants.length === 0) return;
    
    setGameState(GameState.SPINNING);
    setCurrentAiMessage('');
    
    // Fast shuffle animation
    let counter = 0;
    const speed = 50; // ms
    
    if (spinIntervalRef.current) clearInterval(spinIntervalRef.current);
    
    spinIntervalRef.current = window.setInterval(() => {
      const randomIndex = Math.floor(Math.random() * participants.length);
      setDisplayedName(participants[randomIndex].name);
      counter++;
    }, speed);

    // Stop after random time between 2s and 4s
    const spinDuration = 2000 + Math.random() * 2000;
    
    timeoutRef.current = window.setTimeout(() => {
      stopSpin();
    }, spinDuration);
  }, [participants]);

  const stopSpin = async () => {
    if (spinIntervalRef.current) {
      clearInterval(spinIntervalRef.current);
      spinIntervalRef.current = null;
    }

    // Pick winner
    const winnerIndex = Math.floor(Math.random() * participants.length);
    const winnerParticipant = participants[winnerIndex];
    
    setDisplayedName(winnerParticipant.name);
    setGameState(GameState.WINNER_REVEALED);

    // AI Message Generation
    // Don't wait for this to show the name, do it in background then update
    generateWinnerMessage(winnerParticipant.name, topic).then(msg => {
      setCurrentAiMessage(msg);
    });

    const newWinner: Winner = {
      id: winnerParticipant.id,
      name: winnerParticipant.name,
      timestamp: new Date(),
    };

    setWinners(prev => [...prev, newWinner]);

    if (removeWinner) {
      setParticipants(prev => prev.filter(p => p.id !== winnerParticipant.id));
    }
  };

  const handleReset = () => {
    setGameState(GameState.IDLE);
    setDisplayedName(participants.length > 0 ? participants[0].name : '');
    setCurrentAiMessage('');
  };

  // Clean up intervals on unmount
  useEffect(() => {
    return () => {
      if (spinIntervalRef.current) clearInterval(spinIntervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 animate-gradient-x opacity-80"></div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/50">
              <i className="fas fa-star text-white"></i>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Gemini Lucky Draw</h1>
              <p className="text-slate-400 text-sm">AI-Powered Random Picker</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-300 select-none">
              <div className={`w-10 h-5 rounded-full p-1 transition-colors ${removeWinner ? 'bg-indigo-500' : 'bg-slate-700'}`}
                   onClick={() => setRemoveWinner(!removeWinner)}>
                <div className={`w-3 h-3 bg-white rounded-full shadow-md transform transition-transform ${removeWinner ? 'translate-x-5' : 'translate-x-0'}`}></div>
              </div>
              Hapus Pemenang
            </label>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Controls & Input */}
          <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
             <InputSection 
               onUpdateList={handleUpdateList} 
               currentCount={participants.length}
             />
             
             {/* Info Card */}
             <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-4 text-sm text-slate-400">
               <h3 className="text-white font-semibold mb-2"><i className="fas fa-info-circle mr-2"></i>Cara Main</h3>
               <ul className="list-disc list-inside space-y-1">
                 <li>Masukkan nama peserta atau gunakan AI Generator.</li>
                 <li>Klik "PUTAR" untuk mengacak.</li>
                 <li>Pemenang akan mendapatkan ucapan spesial dari AI.</li>
               </ul>
             </div>
          </div>

          {/* Center/Right: Display & Actions */}
          <div className="lg:col-span-8 space-y-6 order-1 lg:order-2 flex flex-col">
            
            <DisplayBoard 
              displayedName={displayedName} 
              gameState={gameState}
              aiMessage={currentAiMessage}
            />

            {/* Main Action Bar */}
            <div className="flex justify-center gap-4">
              {gameState === GameState.IDLE || gameState === GameState.WINNER_REVEALED ? (
                <Button 
                  onClick={startSpin} 
                  disabled={participants.length === 0}
                  className="px-12 py-4 text-xl rounded-full shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-transform"
                >
                  {gameState === GameState.WINNER_REVEALED ? 'Putar Lagi' : 'PUTAR SEKARANG'}
                </Button>
              ) : (
                <Button disabled className="px-12 py-4 text-xl rounded-full opacity-80 cursor-wait">
                  Mengacak...
                </Button>
              )}
              
              {gameState === GameState.WINNER_REVEALED && (
                <Button variant="secondary" onClick={handleReset} className="rounded-full px-6">
                  Reset Tampilan
                </Button>
              )}
            </div>

            {/* Winners List Below on Mobile, Side on large screens if we wanted, but sticking to bottom for now as per grid */}
             <div className="flex-1 min-h-[300px]">
               <WinnersList winners={winners} onClear={() => setWinners([])} />
             </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default App;