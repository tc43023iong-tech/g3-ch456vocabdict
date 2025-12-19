
import React from 'react';
import { FURNITURE_LIST } from '../constants';

interface TreeHouseProps {
  unlockedCount: number;
}

const TreeHouse: React.FC<TreeHouseProps> = ({ unlockedCount }) => {
  const visibleFurniture = FURNITURE_LIST.slice(0, unlockedCount);

  return (
    <div className="w-full max-w-2xl bg-white p-8 rounded-3xl shadow-lg border-2 border-brown-200 relative">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-orange-800">🌳 My Magic Treehouse 🌳</h2>
        <p className="text-orange-600 text-sm">Win games to get more furniture! ({unlockedCount}/{FURNITURE_LIST.length})</p>
      </div>

      <div className="relative w-full aspect-video bg-sky-100 rounded-2xl border-4 border-green-800 p-8 flex flex-wrap gap-4 items-end overflow-hidden justify-center bg-[url('https://picsum.photos/800/600?nature=1')] bg-cover bg-center">
        <div className="absolute inset-0 bg-white/40 pointer-events-none"></div>
        {visibleFurniture.length === 0 ? (
          <div className="text-center w-full z-10 text-gray-500">
             <p className="text-4xl mb-2">🏚️</p>
             <p>It looks empty... Play a game to earn furniture!</p>
          </div>
        ) : (
          visibleFurniture.map((f, idx) => (
            <div 
              key={f.id} 
              className="z-10 text-5xl bg-white/80 p-2 rounded-xl shadow-lg floating"
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              {f.emoji}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TreeHouse;
