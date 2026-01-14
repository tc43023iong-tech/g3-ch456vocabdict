
import React, { useState, useEffect } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const MemoryGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [phase, setPhase] = useState<'memorize' | 'identify'>('memorize');
  const [words, setWords] = useState<string[]>([]);
  const [missingWord, setMissingWord] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState(10);
  const [choices, setChoices] = useState<string[]>([]);

  const startNewRound = () => {
    // Pick 5 unique words
    const subset = [...WORDS].sort(() => 0.5 - Math.random()).slice(0, 5).map(w => w.en.toLowerCase());
    setWords(subset);
    setPhase('memorize');
    setTimeLeft(10);
  };

  useEffect(() => {
    startNewRound();
  }, []);

  useEffect(() => {
    if (phase === 'memorize') {
      const timer = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(timer);
            const missing = words[Math.floor(Math.random() * words.length)];
            setMissingWord(missing);
            const other = WORDS
              .filter(w => !words.includes(w.en.toLowerCase()))
              .sort(() => 0.5 - Math.random())
              .slice(0, 3)
              .map(w => w.en.toLowerCase());
            setChoices([missing, ...other].sort(() => 0.5 - Math.random()));
            setPhase('identify');
            return 0;
          }
          return t - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [phase, words]);

  const handleChoice = (word: string) => {
    if (word === missingWord) {
      onFinish();
    } else {
      startNewRound();
    }
  };

  return (
    <div className="w-full max-w-5xl bg-white p-12 rounded-[4rem] shadow-2xl border-t-[12px] border-orange-400 text-center relative mx-auto">
      <div className="flex items-center justify-center gap-6 mb-10">
        <img src={POKEMON_SPRITES.psyduck} className="w-24 h-24 object-contain animate-bounce" alt="" />
        <h3 className="text-5xl font-black text-orange-600 uppercase tracking-tighter">Brain Power 🧠</h3>
      </div>
      
      {phase === 'memorize' ? (
        <>
          <p className="text-3xl font-bold text-slate-500 mb-10 uppercase tracking-widest">Memorize these words! 🕵️</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
            {words.map((w, i) => (
              <div key={i} className="px-6 py-10 bg-orange-50 rounded-[2.5rem] border-4 border-orange-100 text-3xl font-black text-orange-900 shadow-lg transform transition-transform hover:scale-105 flex items-center justify-center">
                {w}
              </div>
            ))}
          </div>
          <div className="text-9xl font-black text-orange-500 mb-4 animate-pulse">
            {timeLeft}
          </div>
        </>
      ) : (
        <>
          <p className="text-3xl font-bold text-slate-500 mb-10 uppercase tracking-widest">Which one is missing? 🤔</p>
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {words.map((w, i) => (
              w === missingWord ? (
                <div key={i} className="px-8 py-6 bg-gray-100 rounded-[2rem] border-4 border-dashed border-gray-300 text-4xl flex items-center justify-center min-w-[150px]">
                  ❓
                </div>
              ) : (
                <div key={i} className="px-8 py-6 bg-white rounded-[2rem] border-4 border-orange-100 text-3xl font-black text-orange-300 shadow-sm flex items-center justify-center min-w-[150px]">
                  {w}
                </div>
              )
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {choices.map((c, i) => (
              <button
                key={i}
                onClick={() => handleChoice(c)}
                className="p-8 bg-orange-100 hover:bg-orange-500 hover:text-white rounded-[3rem] font-black text-2xl text-orange-800 border-4 border-orange-200 transition-all active:scale-90 shadow-xl"
              >
                {c}
              </button>
            ))}
          </div>
        </>
      )}
      
      <p className="mt-12 text-orange-300 font-bold text-sm uppercase tracking-widest italic">
        Psyduck is watching you! Can you remember? ✨
      </p>
    </div>
  );
};

export default MemoryGame;
