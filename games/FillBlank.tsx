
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
    <div className="w-full max-w-4xl bg-white p-12 rounded-[4rem] shadow-2xl border-t-[12px] border-pink-400 relative mx-auto">
      <div className="absolute -left-6 -top-6 w-40 opacity-20">
        <img src={POKEMON_SPRITES.snorlax} alt="" />
      </div>

      <div className="flex items-center justify-center gap-6 mb-4">
        <img src={POKEMON_SPRITES.snorlax} className="w-24 h-24 object-contain animate-float" alt="" />
        <h3 className="text-5xl font-black text-pink-600 uppercase tracking-tighter">Sentence Quiz ✍️</h3>
      </div>

      <div className="text-center mb-10">
        <span className="bg-pink-100 px-8 py-2 rounded-full text-pink-700 font-black text-lg uppercase tracking-widest border-2 border-pink-200">
          Step {currentIdx + 1} / {WORDS.length} 💖
        </span>
      </div>

      <div className="text-4xl font-bold text-slate-800 leading-relaxed mb-16 p-12 bg-pink-50 rounded-[4rem] text-center border-4 border-pink-100 shadow-inner relative overflow-hidden">
        <div className="absolute top-4 right-4 text-6xl opacity-20">{current.emoji}</div>
        {current.sentence?.split('___').map((part, i, arr) => (
          <React.Fragment key={i}>
            {part}
            {i < arr.length - 1 && (
              <span className="text-pink-500 underline underline-offset-[12px] px-4 font-black decoration-dotted decoration-8">
                ________
              </span>
            )}
          </React.Fragment>
        )) || `Let's find the ${current.emoji} word.`}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handlePick(opt.en)}
            className={`p-8 rounded-[3rem] font-black text-3xl transition-all border-8 shadow-xl lowercase ${
              selected === opt.en ? (opt.en === current.en ? 'bg-green-100 border-green-500 scale-105' : 'bg-red-100 border-red-500 animate-shake scale-95') : 'bg-white border-slate-100 hover:border-pink-300 text-slate-700 hover:scale-[1.03]'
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
