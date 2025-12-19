
import React, { useState, useEffect, useMemo } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const SpellingBee: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userInput, setUserInput] = useState<string[]>([]);
  const target = WORDS[currentIdx].en.toLowerCase();
  
  const handleLetterClick = (letter: string) => {
    if (userInput.length < target.replace(/\s/g, '').length) {
      setUserInput([...userInput, letter]);
    }
  };

  const handleRemove = (index: number) => {
    const next = [...userInput];
    next.splice(index, 1);
    setUserInput(next);
  };

  const letters = useMemo(() => {
    const chars = target.replace(/\s/g, '').split('');
    const extra = 'abcdefghijklmnopqrstuvwxyz'.split('').sort(() => 0.5 - Math.random()).slice(0, 5);
    return [...chars, ...extra].sort(() => 0.5 - Math.random());
  }, [target]);

  useEffect(() => {
    const check = userInput.join('');
    const targetClean = target.replace(/\s/g, '').toLowerCase();
    if (check === targetClean) {
      setTimeout(() => {
        if (currentIdx < WORDS.length - 1) {
          setCurrentIdx(currentIdx + 1);
          setUserInput([]);
        } else {
          onFinish();
        }
      }, 800);
    }
  }, [userInput, target, currentIdx, onFinish]);

  const renderSlots = () => {
    let charIdx = 0;
    return target.split('').map((c, i) => {
      if (c === ' ') {
        return <div key={i} className="w-10" aria-label="space" />; 
      }
      const isFilled = charIdx < userInput.length;
      const displayChar = isFilled ? userInput[charIdx] : '';
      const localIdx = charIdx;
      charIdx++;
      return (
        <button
          key={i}
          onClick={() => isFilled && handleRemove(localIdx)}
          className={`w-12 h-14 border-b-8 border-yellow-500 flex items-center justify-center text-4xl font-black rounded-t-2xl transition-all ${
            isFilled ? 'bg-yellow-400 text-white translate-y-[-6px] shadow-lg' : 'bg-yellow-50 text-transparent'
          }`}
        >
          {displayChar}
        </button>
      );
    });
  };

  return (
    <div className="w-full max-w-3xl bg-white p-12 rounded-[4rem] shadow-2xl text-center border-t-[12px] border-yellow-400 relative">
      <div className="absolute -top-10 -left-10 w-40 opacity-20 rotate-[-15deg]">
        <img src={POKEMON_SPRITES.beedrill} alt="" />
      </div>

      <div className="flex items-center justify-center gap-6 mb-10">
        <img src={POKEMON_SPRITES.beedrill} className="w-20 h-20 object-contain" alt="" />
        <h3 className="text-4xl font-black text-yellow-600 uppercase tracking-tighter">Spelling Bee 🐝</h3>
      </div>

      <div className="text-center mb-10 bg-yellow-50 p-8 rounded-[3rem] border-4 border-yellow-100 shadow-inner">
        <p className="text-[120px] mb-4 leading-none">{WORDS[currentIdx].emoji}</p>
        <p className="text-4xl font-black text-yellow-800 uppercase tracking-widest">{WORDS[currentIdx].zh}</p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-3 mb-16 min-h-[80px]">
        {renderSlots()}
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-7 gap-4 bg-gray-50 p-6 rounded-[3rem] border-2 border-gray-100 shadow-inner">
        {letters.map((l, i) => (
          <button
            key={i}
            onClick={() => handleLetterClick(l)}
            className="p-5 bg-white hover:bg-yellow-400 hover:text-white border-4 border-yellow-100 rounded-[2rem] font-black text-3xl active:scale-90 transition-all shadow-md text-yellow-700 uppercase"
          >
            {l}
          </button>
        ))}
      </div>
      
      <p className="mt-10 text-sm text-yellow-500 font-black uppercase tracking-[0.3em] animate-pulse">
        Tap a slot to fix a mistake!
      </p>
    </div>
  );
};

export default SpellingBee;
