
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
    <div className="w-full max-w-2xl bg-gradient-to-b from-blue-400 to-blue-800 p-8 rounded-[3rem] shadow-2xl relative overflow-hidden min-h-[750px] flex flex-col items-center border-8 border-blue-300">
      {/* Ocean Decoration */}
      <img src={POKEMON_SPRITES.vaporeon} className="absolute -left-10 top-10 w-48 opacity-20 -rotate-12 pointer-events-none" alt="" />
      <div className="absolute top-10 right-10 text-4xl floating opacity-40">🐠</div>
      <div className="absolute top-40 right-10 text-4xl floating opacity-30" style={{animationDelay: '1.5s'}}>🐡</div>
      <div className="absolute bottom-40 left-20 text-4xl floating opacity-40" style={{animationDelay: '0.7s'}}>🐙</div>
      
      <h3 className="text-white text-4xl font-black mb-1 z-10 drop-shadow-xl flex items-center gap-4">
        <img src={POKEMON_SPRITES.vaporeon} className="w-16 h-16 object-contain" alt="" />
        Bubble Pop 🫧
      </h3>
      
      <div className="mb-4 z-10 bg-blue-300/50 px-4 py-1 rounded-full text-white text-sm font-black uppercase tracking-widest border border-blue-200">
        Progress: {currentIdx + 1} / {WORDS.length}
      </div>

      <p className="text-blue-100 text-xl mb-6 z-10 font-bold uppercase tracking-widest">Find this word:</p>
      
      <div className="bg-yellow-400 px-10 py-5 rounded-[2rem] text-blue-900 text-5xl font-black mb-12 z-10 shadow-[0_10px_0_0_#ca8a04] border-b-4 border-yellow-600 animate-pulse">
        {current.zh}
      </div>

      <div className="grid grid-cols-3 gap-8 mb-16 z-10">
        {options.map((opt, i) => (
          <div key={`${currentIdx}-${i}`} className="flex justify-center items-center">
             <button
              onClick={() => handlePop(opt.en)}
              className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-md border-4 border-white/50 flex items-center justify-center text-center p-3 text-white font-black text-xl hover:bg-white/40 transition-all hover:scale-110 floating shadow-inner cursor-pointer active:scale-90"
              style={{ animationDelay: `${i * 0.2}s`, animationDuration: '4s' }}
            >
              {opt.en}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-auto w-full bg-orange-50/90 backdrop-blur-lg p-8 rounded-t-[5rem] border-t-8 border-orange-200 flex flex-col items-center min-h-[180px] z-10 shadow-2xl">
        <div className="text-4xl mb-4 bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-md border-2 border-orange-100">🐚</div>
        <div className="flex flex-wrap justify-center gap-2 max-w-full overflow-hidden">
          {foundPokemon.map((pokeUrl, i) => (
            <img 
              key={i} 
              src={pokeUrl} 
              className="w-16 h-16 object-contain animate-bounce hover:scale-150 transition-transform" 
              style={{ animationDelay: `${i * 0.1}s` }}
              alt="pokemon" 
            />
          ))}
          {foundPokemon.length === 0 && <span className="text-orange-300 font-black italic text-xl uppercase tracking-widest">Empty Shell!</span>}
        </div>
      </div>
    </div>
  );
};

export default BubblePop;
