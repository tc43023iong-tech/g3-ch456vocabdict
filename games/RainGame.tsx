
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
        { id: nextId.current++, en: word.en, left: Math.random() * 70 + 15 }
      ].slice(-10));
    }, 2000);
    return () => clearInterval(interval);
  }, [current]);

  const handlePop = (en: string, id: number) => {
    if (en === current.en) {
      setDrops(prev => prev.filter(d => d.id !== id));
      if (currentIdx < WORDS.length - 1) {
        setCurrentIdx(currentIdx + 1);
      } else {
        onFinish();
      }
    }
  };

  return (
    <div className="w-full max-w-2xl bg-gradient-to-b from-blue-900 via-blue-800 to-indigo-900 rounded-[3rem] shadow-2xl relative overflow-hidden h-[700px] border-8 border-blue-700">
      <div className="absolute inset-0 pointer-events-none opacity-30">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="absolute w-[2px] h-20 bg-blue-100 rain-drop" style={{ left: `${Math.random()*100}%`, animationDuration: `${0.8 + Math.random()}s`, animationDelay: `${Math.random()*2}s` }}></div>
        ))}
      </div>

      <div className="absolute bottom-6 left-6 z-20 flex items-end gap-2">
        <img src={POKEMON_SPRITES.politoed} className="w-32 h-32 object-contain floating" alt="Politoed" />
        <div className="bg-white p-5 rounded-[2rem] rounded-bl-none shadow-2xl border-4 border-green-300 relative mb-4">
          <p className="text-green-800 font-black text-lg leading-tight uppercase tracking-wide">
            I am Politoed! <br/><span className="text-blue-600">Catch the Word!</span>
          </p>
        </div>
      </div>

      <div className="absolute top-12 left-0 right-0 text-center z-10 px-8">
        <div className="bg-white/95 rounded-[2.5rem] p-8 inline-block shadow-2xl border-4 border-blue-400 animate-bounce">
          <p className="text-blue-500 font-black text-xl mb-2 uppercase tracking-widest">Find this drop:</p>
          <p className="text-6xl font-black text-blue-900">{current.zh}</p>
        </div>
      </div>

      {drops.map(drop => (
        <button
          key={drop.id}
          onClick={() => handlePop(drop.en, drop.id)}
          className="absolute w-32 h-44 bg-blue-400/90 flex flex-col items-center justify-center text-center p-4 text-white font-black text-lg rain-drop transition-transform hover:scale-110 active:scale-95 shadow-lg"
          style={{ 
            left: `${drop.left}%`, 
            animationDuration: '7s',
            borderRadius: '50% 50% 50% 50% / 15% 15% 85% 85%',
            clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
            backgroundColor: '#60a5fa',
            border: '2px solid rgba(255,255,255,0.4)'
          }}
        >
          <span className="mt-12 uppercase tracking-tighter drop-shadow-lg">{drop.en}</span>
        </button>
      ))}

      <div className="absolute bottom-6 right-6 bg-white/20 backdrop-blur-md px-6 py-2 rounded-full text-white font-black text-sm uppercase tracking-widest">
        Stage: {currentIdx + 1} / {WORDS.length}
      </div>
    </div>
  );
};

export default RainGame;
