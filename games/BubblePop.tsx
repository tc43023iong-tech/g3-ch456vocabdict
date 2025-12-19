
import React, { useState, useMemo } from 'react';
import { WORDS, POKEMON_SPRITES, POKEMON_IMAGE_LIST } from '../constants';

const BubblePop: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [foundPokemon, setFoundPokemon] = useState<string[]>([]);
  const current = WORDS[currentIdx];

  const options = useMemo(() => {
    const wrong = WORDS.filter(w => w.en !== current.en).sort(() => 0.5 - Math.random()).slice(0, 5);
    return [current, ...wrong].sort(() => 0.5 - Math.random());
  }, [currentIdx, current]);

  const handlePop = (en: string) => {
    if (en === current.en) {
      const nextPokeUrl = POKEMON_IMAGE_LIST[foundPokemon.length % POKEMON_IMAGE_LIST.length];
      setFoundPokemon(prev => [...prev, nextPokeUrl]);
      if (currentIdx < WORDS.length - 1) {
        setCurrentIdx(currentIdx + 1);
      } else {
        setTimeout(onFinish, 2000);
      }
    }
  };

  return (
    <div className="w-full max-w-5xl bg-gradient-to-b from-blue-400 via-blue-600 to-blue-900 p-12 rounded-[5rem] shadow-2xl relative overflow-hidden min-h-[850px] flex flex-col items-center border-[16px] border-blue-300 mx-auto">
      {/* Ocean Decoration */}
      <img src={POKEMON_SPRITES.vaporeon} className="absolute -left-16 top-16 w-64 opacity-20 -rotate-12 pointer-events-none" alt="" />
      <div className="absolute top-10 right-20 text-6xl floating opacity-40">🐠</div>
      <div className="absolute top-60 right-10 text-6xl floating opacity-30" style={{animationDelay: '1.5s'}}>🐡</div>
      <div className="absolute bottom-60 left-20 text-6xl floating opacity-40" style={{animationDelay: '0.7s'}}>🐙</div>
      <div className="absolute bottom-40 right-40 text-6xl floating opacity-30" style={{animationDelay: '2.2s'}}>🦑</div>
      
      <h3 className="text-white text-6xl font-black mb-2 z-10 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] flex items-center gap-6">
        <img src={POKEMON_SPRITES.vaporeon} className="w-24 h-24 object-contain" alt="" />
        Bubble Pop 🫧
      </h3>
      
      <div className="mb-8 z-10 bg-blue-300/40 backdrop-blur-md px-8 py-2 rounded-full text-white text-lg font-black uppercase tracking-[0.3em] border-2 border-white/30">
        Waves: {currentIdx + 1} / {WORDS.length} 🌊
      </div>

      <p className="text-blue-100 text-2xl mb-4 z-10 font-black uppercase tracking-widest drop-shadow-md">Find this secret word:</p>
      
      <div className="bg-yellow-400 px-16 py-8 rounded-[4rem] text-blue-900 text-7xl font-black mb-16 z-10 shadow-[0_12px_0_0_#ca8a04] border-b-8 border-yellow-600 animate-pulse ring-8 ring-yellow-400/30">
        {current.zh}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-12 mb-20 z-10 w-full max-w-4xl px-8">
        {options.map((opt, i) => (
          <div key={`${currentIdx}-${i}`} className="flex justify-center items-center">
             <button
              onClick={() => handlePop(opt.en)}
              className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-white/10 backdrop-blur-xl border-4 border-white/40 flex items-center justify-center text-center p-6 text-white font-black text-2xl sm:text-3xl hover:bg-white/30 transition-all hover:scale-110 floating shadow-[inset_0_4px_20px_rgba(255,255,255,0.4)] cursor-pointer active:scale-75 lowercase"
              style={{ animationDelay: `${i * 0.3}s`, animationDuration: '5s' }}
            >
              {opt.en}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-auto w-full bg-orange-50/95 backdrop-blur-2xl p-10 rounded-t-[6rem] border-t-8 border-orange-200 flex flex-col items-center min-h-[220px] z-10 shadow-3xl">
        <div className="text-5xl mb-6 bg-white w-20 h-20 rounded-full flex items-center justify-center shadow-lg border-4 border-orange-100 animate-bounce">🐚</div>
        <div className="flex flex-wrap justify-center gap-6 max-w-full overflow-hidden">
          {foundPokemon.map((pokeUrl, i) => (
            <img 
              key={i} 
              src={pokeUrl} 
              className="w-20 h-20 object-contain animate-bounce hover:scale-150 transition-transform drop-shadow-md" 
              style={{ animationDelay: `${i * 0.15}s` }}
              alt="pokemon" 
            />
          ))}
          {foundPokemon.length === 0 && <span className="text-orange-300 font-black italic text-2xl uppercase tracking-[0.3em] animate-pulse">Catch 'em all!</span>}
        </div>
      </div>
    </div>
  );
};

export default BubblePop;
