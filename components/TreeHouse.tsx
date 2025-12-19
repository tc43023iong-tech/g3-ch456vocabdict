
import React from 'react';
import { FURNITURE_LIST } from '../constants';

interface TreeHouseProps {
  unlockedCount: number;
}

const TreeHouse: React.FC<TreeHouseProps> = ({ unlockedCount }) => {
  const visibleFurniture = FURNITURE_LIST.slice(0, unlockedCount);

  return (
    <div className="w-full max-w-5xl bg-white p-12 rounded-[4rem] shadow-2xl border-t-[16px] border-orange-200 relative mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-5xl font-black text-orange-800 mb-4 tracking-tighter">🌳 My Magic Treehouse 🌳</h2>
        <p className="text-orange-600 text-2xl font-bold italic">Keep playing to earn more gifts! ({unlockedCount}/{FURNITURE_LIST.length})</p>
      </div>

      <div className="relative w-full aspect-video bg-sky-100 rounded-[4rem] border-[12px] border-green-800 p-12 flex flex-wrap gap-8 items-end overflow-hidden justify-center bg-[url('https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center shadow-inner">
        <div className="absolute inset-0 bg-white/20 pointer-events-none backdrop-blur-[1px]"></div>
        
        {visibleFurniture.length === 0 ? (
          <div className="text-center w-full z-10 bg-white/60 p-12 rounded-[3rem] backdrop-blur-md border-4 border-dashed border-gray-400">
             <p className="text-9xl mb-6 floating">🏚️</p>
             <p className="text-3xl font-black text-gray-600 uppercase tracking-widest">It's a bit lonely here...</p>
             <p className="text-xl text-gray-500 mt-2 font-bold">Win 1 game to start decorating!</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-10 justify-center items-end w-full h-full relative z-10">
            {visibleFurniture.map((f, idx) => (
              <div 
                key={f.id} 
                className="text-8xl bg-white/90 p-6 rounded-[3rem] shadow-2xl floating hover:scale-125 transition-transform cursor-help ring-8 ring-green-100/50"
                style={{ animationDelay: `${idx * 0.3}s` }}
                title="Your Reward!"
              >
                {f.emoji}
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="mt-12 flex justify-center gap-4">
        {[...Array(FURNITURE_LIST.length)].map((_, i) => (
          <div key={i} className={`w-6 h-6 rounded-full border-2 ${i < unlockedCount ? 'bg-orange-500 border-orange-200 shadow-sm animate-pulse' : 'bg-gray-100 border-gray-200'}`}></div>
        ))}
      </div>
    </div>
  );
};

export default TreeHouse;
