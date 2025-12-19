
import React, { useState, useEffect, useMemo } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const MatchingGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [items, setItems] = useState<{ en: string; zh: string }[]>([]);
  const [selectedEn, setSelectedEn] = useState<string | null>(null);
  const [selectedZh, setSelectedZh] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());

  useEffect(() => {
    const subSet = WORDS.sort(() => 0.5 - Math.random()).slice(0, 5);
    setItems(subSet);
  }, []);

  useEffect(() => {
    if (selectedEn && selectedZh) {
      const match = items.find(i => i.en === selectedEn && i.zh === selectedZh);
      if (match) {
        setMatched(prev => new Set(prev).add(selectedEn));
      }
      setSelectedEn(null);
      setSelectedZh(null);
    }
  }, [selectedEn, selectedZh, items]);

  useEffect(() => {
    if (matched.size === items.length && items.length > 0) {
      setTimeout(onFinish, 1500);
    }
  }, [matched, items, onFinish]);

  const shuffledZh = useMemo(() => [...items].sort(() => 0.5 - Math.random()), [items]);

  return (
    <div className="w-full max-w-2xl bg-white p-10 rounded-[3rem] shadow-2xl border-t-8 border-purple-400">
      <div className="flex items-center justify-center gap-4 mb-8">
        <img src={POKEMON_SPRITES.eevee} className="w-16 h-16 object-contain" alt="" />
        <h3 className="text-3xl font-black text-purple-600 uppercase">Match Pairs 🔗</h3>
      </div>
      
      <div className="flex justify-between gap-8">
        <div className="flex flex-col gap-5 w-1/2">
          {items.map(i => (
            <button
              key={i.en}
              disabled={matched.has(i.en)}
              onClick={() => setSelectedEn(i.en)}
              className={`p-6 rounded-2xl font-black text-xl transition-all border-4 shadow-sm ${
                matched.has(i.en) ? 'bg-green-100 border-green-500 text-green-700 opacity-50' :
                selectedEn === i.en ? 'bg-purple-200 border-purple-500 text-purple-900 scale-105' : 'bg-gray-50 hover:bg-purple-50 border-gray-100 text-gray-700'
              }`}
            >
              {i.en} {matched.has(i.en) && '✅'}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-5 w-1/2">
          {shuffledZh.map(i => (
            <button
              key={i.zh}
              disabled={matched.has(i.en)}
              onClick={() => setSelectedZh(i.zh)}
              className={`p-6 rounded-2xl font-black text-xl transition-all border-4 shadow-sm ${
                matched.has(i.en) ? 'bg-green-100 border-green-500 text-green-700 opacity-50' :
                selectedZh === i.zh ? 'bg-purple-200 border-purple-500 text-purple-900 scale-105' : 'bg-gray-50 hover:bg-purple-50 border-gray-100 text-gray-700'
              }`}
            >
              {i.zh} {matched.has(i.en) && '✅'}
            </button>
          ))}
        </div>
      </div>

      {matched.size === items.length && items.length > 0 && (
        <div className="mt-10 text-center text-3xl text-green-600 font-black animate-pulse bg-green-50 p-4 rounded-2xl border-2 border-green-200">
          Super Clear! 🌈
        </div>
      )}
    </div>
  );
};

export default MatchingGame;
