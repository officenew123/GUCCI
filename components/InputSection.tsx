import React, { useState, useCallback } from 'react';
import { Button } from './Button';
import { generateParticipantList } from '../services/geminiService';

interface InputSectionProps {
  onUpdateList: (names: string[]) => void;
  currentCount: number;
}

export const InputSection: React.FC<InputSectionProps> = ({ onUpdateList, currentCount }) => {
  const [inputText, setInputText] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isOpen, setIsOpen] = useState(true);

  const handleManualUpdate = useCallback(() => {
    const names = inputText
      .split('\n')
      .map(n => n.trim())
      .filter(n => n.length > 0);
    onUpdateList(names);
  }, [inputText, onUpdateList]);

  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const names = await generateParticipantList(aiPrompt);
      const formattedNames = names.join('\n');
      setInputText(prev => prev ? `${prev}\n${formattedNames}` : formattedNames);
      onUpdateList([...inputText.split('\n').filter(Boolean), ...names]);
    } catch (error) {
      alert("Gagal membuat daftar. Coba lagi.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className={`bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl p-6 transition-all duration-300 ${isOpen ? '' : 'h-16 overflow-hidden'}`}>
      <div className="flex justify-between items-center mb-4 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <i className="fas fa-users text-indigo-400"></i>
          Daftar Peserta <span className="text-sm font-normal text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full ml-2">{currentCount}</span>
        </h2>
        <i className={`fas fa-chevron-down transition-transform ${isOpen ? 'rotate-180' : ''} text-slate-400`}></i>
      </div>

      {isOpen && (
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Contoh: Hewan lucu, Karakter anime..."
              className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              onKeyDown={(e) => e.key === 'Enter' && handleAiGenerate()}
            />
            <Button 
              onClick={handleAiGenerate} 
              isLoading={isGenerating}
              variant="secondary"
              className="whitespace-nowrap"
              icon="fa-magic"
            >
              Auto Generate
            </Button>
          </div>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onBlur={handleManualUpdate}
            placeholder="Masukkan nama peserta (satu nama per baris)..."
            className="w-full h-40 bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-200 focus:outline-none focus:border-indigo-500 font-mono text-sm resize-y"
          />
          
          <div className="flex justify-end">
            <Button onClick={handleManualUpdate} variant="ghost" size="sm">
              Update List Manual
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};