
import React, { useState, useMemo } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const PokemonBattle: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [myHp, setMyHp] = useState(100);
  const [enemyHp, setEnemyHp] = useState(100);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const current = WORDS[currentIdx];
  const options = useMemo(() => {
    return [current, ...WORDS.filter(w => w.en !== current.en).sort(() => 0.5 - Math.random()).slice(0, 3)].sort(() => 0.5 - Math.random());
  }, [currentIdx]);

  const handleAttack = (en: string) => {
    if (en.toLowerCase() === current.en.toLowerCase()) {
      setEnemyHp(prev => Math.max(0, prev - 25));
      setFeedback("Pikachu used THUNDERBOLT! ⚡");
      if (enemyHp <= 25) {
        setTimeout(onFinish, 2000);
      } else {
        setTimeout(() => {
          setFeedback(null);
          setCurrentIdx(prev => (prev + 1) % WORDS.length);
        }, 1200);
      }
    } else {
      setMyHp(prev => Math.max(0, prev - 15));
      setFeedback("Charizard used FLAMETHROWER! 🔥");
      setTimeout(() => setFeedback(null), 1200);
    }
  };

  const getHpColor = (hp: number) => {
    if (hp > 50) return 'bg-green-500 shadow-[0_0_20px_#22c55e]';
    if (hp > 20) return 'bg-yellow-400 shadow-[0_0_20px_#facc15]';
    return 'bg-red-500 shadow-[0_0_20px_#ef4444] animate-pulse';
  };

  return (
    <div className="w-full max-w-5xl bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 p-12 rounded-[5rem] shadow-[0_0_100px_rgba(0,0,0,0.6)] border-[8px] border-slate-700 text-white relative overflow-hidden mx-auto">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>

      {/* Progress Header */}
      <div className="relative z-20 text-center mb-12">
        <span className="bg-yellow-400/20 px-10 py-3 rounded-full border-2 border-yellow-400/50 text-yellow-400 font-black text-xl uppercase tracking-[0.3em]">
          Mastery Round: {currentIdx + 1} / {WORDS.length} ⚔️
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16 relative z-10">
        <div className="flex flex-col items-center lg:items-end order-1 lg:order-none">
          <div className="bg-slate-800/90 p-8 rounded-[3rem] border-4 border-slate-600 w-full max-w-md backdrop-blur-xl shadow-2xl relative">
            <div className="font-black flex justify-between mb-4 tracking-[0.3em] text-orange-400 text-lg uppercase">
              <span>Charizard</span><span>Lv.99</span>
            </div>
            <div className="w-full bg-slate-700 h-8 rounded-full overflow-hidden border-2 border-slate-600 mb-2">
              <div className={`h-full transition-all duration-1000 ${getHpColor(enemyHp)}`} style={{ width: `${enemyHp}%` }}></div>
            </div>
            <div className="text-right text-sm mt-1 text-slate-400 font-black">ENERGY: {enemyHp}/100</div>
          </div>
          <img src={POKEMON_SPRITES.charizard} className="w-64 h-64 object-contain floating drop-shadow-[0_0_50px_rgba(239,68,68,0.5)] mt-4" alt="Charizard" />
        </div>

        <div className="flex flex-col items-center lg:items-start">
          <img src={POKEMON_SPRITES.pikachu} className="w-64 h-64 object-contain floating drop-shadow-[0_0_50px_rgba(250,204,21,0.5)] mb-4" style={{animationDelay: '0.5s'}} alt="Pikachu" />
          <div className="bg-slate-800/90 p-8 rounded-[3rem] border-4 border-slate-600 w-full max-w-md backdrop-blur-xl shadow-2xl relative">
            <div className="font-black flex justify-between mb-4 tracking-[0.3em] text-yellow-400 text-lg uppercase">
              <span>Pikachu</span><span>Lv.50</span>
            </div>
            <div className="w-full bg-slate-700 h-8 rounded-full overflow-hidden border-2 border-slate-600 mb-2">
              <div className={`h-full transition-all duration-1000 ${getHpColor(myHp)}`} style={{ width: `${myHp}%` }}></div>
            </div>
            <div className="text-right text-sm mt-1 text-slate-400 font-black">ENERGY: {myHp}/100</div>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-[4rem] p-10 text-slate-900 min-h-[300px] border-8 border-slate-300 shadow-[inset_0_8px_30px_rgba(0,0,0,0.2)] relative z-10 flex flex-col items-center justify-center">
        {feedback ? (
          <div className="text-5xl font-black animate-pulse text-indigo-700 italic uppercase text-center leading-tight drop-shadow-sm">
            {feedback}
          </div>
        ) : (
          <div className="w-full text-center">
            <p className="text-2xl mb-4 font-black text-slate-400 uppercase tracking-widest">Select the move for Word {current.id}:</p>
            <p className="text-4xl font-bold text-slate-800 mb-10 leading-snug px-4">
               "{current.sentence?.replace('___', '______').toLowerCase() || `i want to find the ${current.emoji} ______ right now.`}"
            </p>
            <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
              {options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAttack(opt.en)}
                  className="p-8 bg-white hover:bg-yellow-400 hover:text-white border-4 border-slate-200 hover:border-yellow-500 rounded-[3rem] font-black text-3xl transition-all active:scale-90 shadow-xl text-slate-700 lowercase"
                >
                  {opt.en.toLowerCase()}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PokemonBattle;
