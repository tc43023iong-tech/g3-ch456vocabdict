
import React, { useState, useEffect, useMemo } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const SpellingBee: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  // Store indices of lettersPool in the order they were clicked
  const [userInputIndices, setUserInputIndices] = useState<number[]>([]);
  
  const target = WORDS[currentIdx].en.toLowerCase();
  const targetNoSpace = target.replace(/\s/g, '');

  const lettersPool = useMemo(() => {
    // Only give the exact letters needed for the word, shuffled
    return target.replace(/\s/g, '').split('').sort(() => 0.5 - Math.random());
  }, [target]);

  const handleLetterClick = (poolIndex: number) => {
    if (userInputIndices.length < targetNoSpace.length) {
      setUserInputIndices([...userInputIndices, poolIndex]);
    }
  };

  const handleRemove = (orderIndex: number) => {
    const next = [...userInputIndices];
    next.splice(orderIndex, 1);
    setUserInputIndices(next);
  };

  useEffect(() => {
    const check = userInputIndices.map(idx => lettersPool[idx]).join('').toLowerCase();
    const targetClean = targetNoSpace.toLowerCase();
    
    if (check === targetClean && check.length === targetClean.length) {
      setTimeout(() => {
        if (currentIdx < WORDS.length - 1) {
          setCurrentIdx(currentIdx + 1);
          setUserInputIndices([]);
        } else {
          onFinish();
        }
      }, 800);
    }
  }, [userInputIndices, targetNoSpace, currentIdx, onFinish, lettersPool]);

  const renderSlots = () => {
    let charIdx = 0;
    return target.split('').map((c, i) => {
      if (c === ' ') {
        return <div key={i} className="w-12" aria-label="space" />; 
      }
      const isFilled = charIdx < userInputIndices.length;
      const displayChar = isFilled ? lettersPool[userInputIndices[charIdx]] : '';
      const localIdx = charIdx;
      charIdx++;
      return (
        <button
          key={i}
          onClick={() => isFilled && handleRemove(localIdx)}
          className={`w-14 h-20 sm:w-20 sm:h-24 border-b-8 border-yellow-500 flex items-center justify-center text-4xl sm:text-6xl font-black rounded-t-[2.5rem] transition-all lowercase ${
            isFilled ? 'bg-yellow-400 text-white translate-y-[-8px] shadow-2xl' : 'bg-yellow-50 text-transparent border-dashed'
          }`}
        >
          {displayChar}
        </button>
      );
    });
  };

  return (
    <div className="w-full max-w-5xl bg-white p-12 rounded-[5rem] shadow-2xl text-center border-t-[16px] border-yellow-400 relative mx-auto overflow-hidden">
      <div className="absolute -top-12 -left-12 w-48 opacity-10 rotate-[-15deg] pointer-events-none">
        <img src={POKEMON_SPRITES.beedrill} alt="" />
      </div>

      <div className="flex items-center justify-center gap-8 mb-10">
        <img src={POKEMON_SPRITES.beedrill} className="w-24 h-24 object-contain" alt="" />
        <h3 className="text-6xl font-black text-yellow-600 uppercase tracking-tighter">Spelling Bee 🐝</h3>
      </div>

      <div className="flex flex-col items-center gap-12">
        {/* Top: Card with Emoji and ZH */}
        <div className="w-full max-w-3xl text-center bg-yellow-50 p-10 rounded-[4rem] border-4 border-yellow-100 shadow-inner">
          <p className="text-[150px] mb-4 leading-none floating">{WORDS[currentIdx].emoji}</p>
          <p className="text-5xl font-black text-yellow-800 uppercase tracking-[0.2em]">{WORDS[currentIdx].zh}</p>
        </div>
        
        {/* Middle: Result Slots */}
        <div className="flex flex-wrap justify-center gap-4 min-h-[120px] w-full">
          {renderSlots()}
        </div>

        {/* Bottom: Keyboard - Selected letters disappear */}
        <div className="w-full max-w-4xl bg-gray-50 p-10 rounded-[4rem] border-4 border-gray-100 shadow-inner min-h-[180px]">
          <div className="flex flex-wrap justify-center gap-4">
            {lettersPool.map((l, i) => {
              const isUsed = userInputIndices.includes(i);
              return (
                <button
                  key={i}
                  disabled={isUsed}
                  onClick={() => handleLetterClick(i)}
                  className={`w-20 h-20 sm:w-24 sm:h-24 bg-white border-4 border-yellow-100 rounded-[2.5rem] font-black text-4xl sm:text-5xl transition-all shadow-xl text-yellow-700 lowercase ${
                    isUsed 
                      ? 'opacity-0 pointer-events-none scale-50' 
                      : 'hover:bg-yellow-400 hover:text-white active:scale-75'
                  }`}
                >
                  {l}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      <p className="mt-12 text-2xl text-yellow-400 font-black uppercase tracking-[0.4em] animate-pulse italic">
        🌟 Tap the letters to spell! Tap a word to put it back! 🌟
      </p>
    </div>
  );
};

export default SpellingBee;
