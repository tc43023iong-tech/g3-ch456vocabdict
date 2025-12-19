
import React, { useState, useEffect, useRef } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const RainGame: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [drops, setDrops] = useState<{ id: number; en: string; left: number }[]>([]);
  const nextId = useRef(0);
  const current = WORDS[currentIdx];

  useEffect(() => {
    const interval = setInterval(() => {
      const isTarget = Math.random() > 0.6; 
      const word = isTarget ? current : WORDS[Math.floor(Math.random() * WORDS.length)];
      setDrops(prev => [
        ...prev,
        { id: nextId.current++, en: word.en.toLowerCase(), left: Math.random() * 80 + 10 }
      ].slice(-10));
    }, 2000);
    return () => clearInterval(interval);
  }, [current]);

  const handlePop = (en: string, id: number) => {
    if (en.toLowerCase() === current.en.toLowerCase()) {
      setDrops(prev => prev.filter(d => d.id !== id));
      if (currentIdx < WORDS.length - 1) {
        setCurrentIdx(currentIdx + 1);
      } else {
        onFinish();
      }
    }
  };

  return (
    <div className="w-full max-w-5xl bg-gradient-to-b from-blue-900 via-blue-800 to-indigo-950 rounded-[5rem] shadow-2xl relative overflow-hidden h-[850px] border-[16px] border-blue-700 mx-auto">
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {[...Array(30)].map((_, i) => (
          <div key={i} className="absolute w-[3px] h-32 bg-blue-100 rain-drop" style={{ left: `${Math.random()*100}%`, animationDuration: `${0.6 + Math.random()}s`, animationDelay: `${Math.random()*2}s` }}></div>
        ))}
      </div>

      <div className="absolute bottom-12 left-12 z-20 flex items-end gap-6">
        <img src={POKEMON_SPRITES.politoed} className="w-48 h-48 object-contain floating" alt="Politoed" />
        <div className="bg-white/95 p-8 rounded-[4rem] rounded-bl-none shadow-3xl border-8 border-green-300 relative mb-8 backdrop-blur-md">
          <p className="text-green-800 font-black text-3xl leading-tight uppercase tracking-widest">
            Hey! I'm Politoed! 👋 <br/><span className="text-blue-600 text-2xl">Catch the Blue Drop!</span>
          </p>
        </div>
      </div>

      <div className="absolute top-16 left-0 right-0 text-center z-10 px-12">
        <div className="bg-white/95 rounded-[5rem] p-12 inline-block shadow-3xl border-8 border-blue-400 animate-bounce backdrop-blur-md ring-8 ring-blue-400/20">
          <p className="text-blue-500 font-black text-2xl mb-4 uppercase tracking-[0.4em]">Look for this drop:</p>
          <p className="text-8xl font-black text-blue-900">{current.zh}</p>
        </div>
      </div>

      {drops.map(drop => (
        <button
          key={drop.id}
          onClick={() => handlePop(drop.en, drop.id)}
          className="absolute w-40 h-56 bg-blue-400/90 flex flex-col items-center justify-center text-center p-6 text-white font-black text-2xl rain-drop transition-transform hover:scale-125 active:scale-75 shadow-2xl backdrop-blur-sm group"
          style={{ 
            left: `${drop.left}%`, 
            animationDuration: '8s',
            borderRadius: '50% 50% 50% 50% / 15% 15% 85% 85%',
            clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
            backgroundColor: '#60a5fa',
            border: '4px solid rgba(255,255,255,0.6)'
          }}
        >
          <span className="mt-20 uppercase tracking-tighter drop-shadow-xl group-hover:rotate-6 transition-transform lowercase">{drop.en}</span>
        </button>
      ))}

      <div className="absolute bottom-10 right-10 bg-white/20 backdrop-blur-xl px-10 py-4 rounded-full text-white font-black text-xl uppercase tracking-[0.3em] border-2 border-white/30 shadow-lg">
        Drop {currentIdx + 1} / {WORDS.length} ☔
      </div>
    </div>
  );
};

export default RainGame;
