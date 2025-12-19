
import React, { useState, useMemo } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const FillBlank: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const current = WORDS[currentIdx];
  const options = useMemo(() => {
    return [current, ...WORDS.filter(w => w.en !== current.en).sort(() => 0.5 - Math.random()).slice(0, 3)].sort(() => 0.5 - Math.random());
  }, [currentIdx]);

  const handlePick = (en: string) => {
    setSelected(en);
    if (en === current.en) {
      setTimeout(() => {
        setSelected(null);
        if (currentIdx < WORDS.length - 1) {
          setCurrentIdx(currentIdx + 1);
        } else {
          onFinish();
        }
      }, 1000);
    } else {
      setTimeout(() => setSelected(null), 1000);
    }
  };

  return (
    <div className="w-full max-w-2xl bg-white p-10 rounded-[3rem] shadow-2xl border-t-8 border-pink-400 relative">
      <div className="absolute -left-4 -top-4 w-28 opacity-30">
        <img src={POKEMON_SPRITES.snorlax} alt="" />
      </div>

      <div className="flex items-center justify-center gap-4 mb-2">
        <img src={POKEMON_SPRITES.snorlax} className="w-16 h-16 object-contain" alt="" />
        <h3 className="text-3xl font-black text-pink-600 uppercase">Sentence Quiz ✍️</h3>
      </div>

      <div className="text-center mb-8">
        <span className="bg-pink-100 px-4 py-1 rounded-full text-pink-700 font-black text-xs uppercase tracking-[0.2em]">
          Question {currentIdx + 1} / {WORDS.length}
        </span>
      </div>

      <div className="text-3xl font-bold text-slate-800 leading-relaxed mb-12 p-10 bg-pink-50 rounded-[3rem] text-center border-2 border-pink-100 shadow-inner">
        {current.sentence?.split('___').map((part, i, arr) => (
          <React.Fragment key={i}>
            {part}
            {i < arr.length - 1 && <span className="text-pink-500 underline underline-offset-8 px-2 font-black">________</span>}
          </React.Fragment>
        )) || `I like the ${current.emoji} ____.`}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handlePick(opt.en)}
            className={`p-6 rounded-2xl font-black text-2xl transition-all border-4 shadow-md ${
              selected === opt.en ? (opt.en === current.en ? 'bg-green-100 border-green-500 scale-105' : 'bg-red-100 border-red-500 animate-shake') : 'bg-white border-slate-100 hover:border-pink-300 text-slate-700'
            }`}
          >
            {opt.en}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FillBlank;
