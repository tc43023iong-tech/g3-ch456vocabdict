
import React, { useState, useEffect, useMemo } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const WORDS_PER_ROUND = 5;

const MatchingGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [round, setRound] = useState(0);
  const [selectedEn, setSelectedEn] = useState<string | null>(null);
  const [selectedZh, setSelectedZh] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());

  const totalRounds = Math.ceil(WORDS.length / WORDS_PER_ROUND);

  const currentItems = useMemo(() => {
    return WORDS.slice(round * WORDS_PER_ROUND, (round + 1) * WORDS_PER_ROUND);
  }, [round]);

  const shuffledZh = useMemo(() => {
    return [...currentItems].sort(() => 0.5 - Math.random());
  }, [currentItems]);

  useEffect(() => {
    if (selectedEn && selectedZh) {
      const match = currentItems.find(i => i.en === selectedEn && i.zh === selectedZh);
      if (match) {
        setMatched(prev => new Set(prev).add(selectedEn));
      }
      setSelectedEn(null);
      setSelectedZh(null);
    }
  }, [selectedEn, selectedZh, currentItems]);

  useEffect(() => {
    if (matched.size === currentItems.length && currentItems.length > 0) {
      setTimeout(() => {
        if (round < totalRounds - 1) {
          setRound(prev => prev + 1);
          setMatched(new Set());
        } else {
          onFinish();
        }
      }, 1200);
    }
  }, [matched, currentItems, round, totalRounds, onFinish]);

  return (
    <div className="w-full max-w-5xl bg-white p-12 rounded-[4rem] shadow-2xl border-t-[12px] border-purple-400 mx-auto">
      <div className="flex items-center justify-center gap-6 mb-6">
        <img src={POKEMON_SPRITES.eevee} className="w-28 h-28 object-contain animate-bounce" alt="" />
        <h3 className="text-5xl font-black text-purple-600 uppercase tracking-tighter">Perfect Match 🔗</h3>
      </div>
      
      <div className="text-center mb-10">
        <span className="bg-purple-100 px-10 py-3 rounded-full text-purple-700 font-black text-lg uppercase tracking-widest border-2 border-purple-200">
          Round {round + 1} of {totalRounds} 🌈
        </span>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between gap-12">
        <div className="flex flex-col gap-6 w-full md:w-1/2">
          {currentItems.map(i => (
            <button
              key={i.en}
              disabled={matched.has(i.en)}
              onClick={() => setSelectedEn(i.en)}
              className={`p-8 rounded-[3rem] font-black text-3xl transition-all border-4 shadow-xl h-28 flex items-center justify-center text-center lowercase ${
                matched.has(i.en) ? 'bg-green-100 border-green-500 text-green-700 opacity-40 scale-95' :
                selectedEn === i.en ? 'bg-purple-200 border-purple-600 text-purple-900 scale-105 ring-4 ring-purple-100' : 'bg-gray-50 hover:bg-purple-50 border-gray-100 text-gray-700 hover:scale-[1.02]'
              }`}
            >
              {i.en} {matched.has(i.en) && '✅'}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-6 w-full md:w-1/2">
          {shuffledZh.map(i => (
            <button
              key={i.zh}
              disabled={matched.has(i.en)}
              onClick={() => setSelectedZh(i.zh)}
              className={`p-8 rounded-[3rem] font-black text-3xl transition-all border-4 shadow-xl h-28 flex items-center justify-center text-center ${
                matched.has(i.en) ? 'bg-green-100 border-green-500 text-green-700 opacity-40 scale-95' :
                selectedZh === i.zh ? 'bg-purple-200 border-purple-600 text-purple-900 scale-105 ring-4 ring-purple-100' : 'bg-gray-50 hover:bg-purple-50 border-gray-100 text-gray-700 hover:scale-[1.02]'
              }`}
            >
              {i.zh} {matched.has(i.en) && '✅'}
            </button>
          ))}
        </div>
      </div>

      {matched.size === currentItems.length && currentItems.length > 0 && (
        <div className="mt-12 text-center text-4xl text-green-600 font-black animate-pulse bg-green-50 p-10 rounded-[4rem] border-8 border-green-100">
          ✨ AMAZING JOB! ✨
        </div>
      )}
    </div>
  );
};

export default MatchingGame;
