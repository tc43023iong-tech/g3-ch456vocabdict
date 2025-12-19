
import React from 'react';
import { WORDS } from '../constants';

const WordList: React.FC = () => {
  return (
    <div className="w-full bg-white p-8 rounded-[3rem] shadow-2xl border-4 border-green-100 animate-in fade-in zoom-in duration-300">
      <h2 className="text-4xl font-black text-green-700 mb-10 flex items-center gap-4 justify-center underline decoration-green-200 underline-offset-8">
        📚 Dictionary Review (1-45)
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {WORDS.map((word, index) => (
          <div key={word.id} className="p-6 bg-green-50 rounded-[2rem] hover:bg-green-100 transition-all flex items-center gap-6 border-2 border-transparent hover:border-green-200 shadow-sm group">
            <div className="flex flex-col items-center justify-center bg-white min-w-[60px] h-[60px] rounded-2xl shadow-md border-2 border-green-200 group-hover:scale-110 transition-transform">
              <span className="text-xs font-black text-green-400">NO.</span>
              <span className="text-xl font-black text-green-700">{word.id}</span>
            </div>
            <span className="text-5xl bg-white p-3 rounded-2xl shadow-inner">{word.emoji}</span>
            <div className="flex-1">
              <p className="font-black text-green-900 text-2xl capitalize leading-tight">{word.en}</p>
              <p className="text-green-600 font-bold text-lg">{word.zh}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WordList;
