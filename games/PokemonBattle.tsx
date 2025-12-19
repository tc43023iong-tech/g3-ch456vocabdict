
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
    if (en === current.en) {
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
    if (hp > 50) return 'bg-green-500 shadow-[0_0_15px_#22c55e]';
    if (hp > 20) return 'bg-yellow-400 shadow-[0_0_15px_#facc15]';
    return 'bg-red-500 shadow-[0_0_15px_#ef4444] animate-pulse';
  };

  return (
    <div className="w-full max-w-2xl bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 p-10 rounded-[3rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] border-4 border-slate-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>

      <div className="flex justify-between items-start mb-20 relative z-10">
        <div className="bg-slate-800/90 p-5 rounded-2xl border-2 border-slate-600 w-64 backdrop-blur-md shadow-xl">
          <div className="font-black flex justify-between mb-2 tracking-[0.2em] text-orange-400 text-sm"><span>CHARIZARD</span><span>Lv.100</span></div>
          <div className="w-full bg-slate-700 h-5 rounded-full overflow-hidden border border-slate-600">
            <div className={`h-full transition-all duration-1000 ${getHpColor(enemyHp)}`} style={{ width: `${enemyHp}%` }}></div>
          </div>
          <div className="text-right text-[10px] mt-1 text-slate-500 font-bold">HP: {enemyHp}/100</div>
        </div>
        <img src={POKEMON_SPRITES.charizard} className="w-48 h-48 object-contain floating drop-shadow-[0_0_30px_rgba(239,68,68,0.4)]" alt="Charizard" />
      </div>

      <div className="flex justify-between items-end mb-12 relative z-10">
        <img src={POKEMON_SPRITES.pikachu} className="w-48 h-48 object-contain floating drop-shadow-[0_0_30px_rgba(250,204,21,0.4)]" style={{animationDelay: '0.5s'}} alt="Pikachu" />
        <div className="bg-slate-800/90 p-5 rounded-2xl border-2 border-slate-600 w-64 backdrop-blur-md shadow-xl">
          <div className="font-black flex justify-between mb-2 tracking-[0.2em] text-yellow-400 text-sm"><span>PIKACHU</span><span>Lv.50</span></div>
          <div className="w-full bg-slate-700 h-5 rounded-full overflow-hidden border border-slate-600">
            <div className={`h-full transition-all duration-1000 ${getHpColor(myHp)}`} style={{ width: `${myHp}%` }}></div>
          </div>
          <div className="text-right text-[10px] mt-1 text-slate-500 font-bold">HP: {myHp}/100</div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-[2.5rem] p-8 text-slate-900 min-h-[200px] border-4 border-slate-300 shadow-[inset_0_4px_10px_rgba(0,0,0,0.1)] relative z-10">
        {feedback ? (
          <div className="text-3xl font-black h-full flex items-center justify-center animate-pulse text-indigo-700 italic uppercase">
            {feedback}
          </div>
        ) : (
          <div className="flex flex-col h-full text-center">
            <p className="text-xl mb-6 font-black text-slate-500 uppercase tracking-widest">Select Attack:</p>
            <p className="text-2xl mb-8 font-bold text-slate-800 leading-tight">
               "{current.sentence?.replace('___', '______') || `Let's go to the ${current.emoji} ______.`}"
            </p>
            <div className="grid grid-cols-2 gap-4">
              {options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAttack(opt.en)}
                  className="p-5 bg-white hover:bg-yellow-400 hover:text-white border-2 border-slate-200 hover:border-yellow-500 rounded-2xl font-black text-xl transition-all active:scale-90 shadow-md text-slate-700 uppercase"
                >
                  {opt.en}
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
