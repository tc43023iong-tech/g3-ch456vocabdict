
import React, { useState, useEffect } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const GRID_SIZE = 12;

const WordSearch: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [grid, setGrid] = useState<string[][]>([]);
  const [foundWords, setFoundWords] = useState<Set<string>>(new Set());
  const [selection, setSelection] = useState<{ start: {r:number, c:number}, end: {r:number, c:number} | null } | null>(null);
  const [targetWords, setTargetWords] = useState<string[]>([]);

  useEffect(() => {
    // Pick 5 words that fit
    const eligibleWords = WORDS.filter(w => w.en.replace(/\s/g, '').length <= GRID_SIZE);
    const list = eligibleWords
      .sort(() => 0.5 - Math.random())
      .slice(0, 5)
      .map(w => w.en.replace(/\s/g, '').toLowerCase());
    
    setTargetWords(list);
    
    let newGrid = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(''));
    
    list.forEach(word => {
      let placed = false;
      let attempts = 0;
      while (!placed && attempts < 100) {
        attempts++;
        const direction = Math.random() > 0.5 ? 'H' : 'V';
        const maxR = direction === 'V' ? GRID_SIZE - word.length : GRID_SIZE - 1;
        const maxC = direction === 'H' ? GRID_SIZE - word.length : GRID_SIZE - 1;
        
        const r = Math.floor(Math.random() * (maxR + 1));
        const c = Math.floor(Math.random() * (maxC + 1));
        
        let canPlace = true;
        for (let i = 0; i < word.length; i++) {
          const rr = direction === 'V' ? r + i : r;
          const cc = direction === 'H' ? c + i : c;
          if (newGrid[rr][cc] !== '' && newGrid[rr][cc] !== word[i]) {
            canPlace = false;
            break;
          }
        }

        if (canPlace) {
          for (let i = 0; i < word.length; i++) {
            const rr = direction === 'V' ? r + i : r;
            const cc = direction === 'H' ? c + i : c;
            newGrid[rr][cc] = word[i];
          }
          placed = true;
        }
      }
    });

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (newGrid[r][c] === '') {
          newGrid[r][c] = "abcdefghijklmnopqrstuvwxyz"[Math.floor(Math.random() * 26)];
        }
      }
    }
    setGrid(newGrid);
  }, []);

  const handleCellClick = (r: number, c: number) => {
    if (!selection) {
      setSelection({ start: { r, c }, end: null });
    } else {
      const selectedWord = getSelectedWord(selection.start, { r, c });
      if (selectedWord && targetWords.includes(selectedWord)) {
        setFoundWords(prev => new Set(prev).add(selectedWord));
      }
      setSelection(null);
    }
  };

  const getSelectedWord = (start: {r:number, c:number}, end: {r:number, c:number}) => {
    if (start.r === end.r) { 
      const s = Math.min(start.c, end.c);
      const e = Math.max(start.c, end.c);
      return grid[start.r].slice(s, e + 1).join('');
    } else if (start.c === end.c) { 
      const s = Math.min(start.r, end.r);
      const e = Math.max(start.r, end.r);
      let res = '';
      for (let i = s; i <= e; i++) {
        if (grid[i]) res += grid[i][start.c];
      }
      return res;
    }
    return null;
  };

  useEffect(() => {
    if (foundWords.size === targetWords.length && targetWords.length > 0) {
      setTimeout(onFinish, 1500);
    }
  }, [foundWords, targetWords, onFinish]);

  return (
    <div className="w-full max-w-5xl bg-white p-10 rounded-[4rem] shadow-2xl border-t-[12px] border-indigo-400 text-center mx-auto">
      <div className="flex items-center justify-center gap-6 mb-6">
        <img src={POKEMON_SPRITES.meowth} className="w-24 h-24 object-contain" alt="" />
        <h3 className="text-5xl font-black text-indigo-600 uppercase tracking-tighter">Word Hunter 🔍</h3>
      </div>

      <div className="mb-6 inline-block bg-indigo-100 px-8 py-2 rounded-full text-indigo-800 font-black text-lg">
         🌟 Found: {foundWords.size} / {targetWords.length} 🌟
      </div>

      <div className="flex flex-wrap gap-4 justify-center mb-10">
        {targetWords.map(w => (
          <span key={w} className={`px-6 py-3 rounded-[2rem] text-3xl font-black shadow-md border-4 transition-all lowercase ${
            foundWords.has(w) 
              ? 'bg-green-100 text-green-700 line-through border-green-400 scale-90 opacity-60' 
              : 'bg-indigo-50 text-indigo-600 border-indigo-100'
          }`}>
            {w}
          </span>
        ))}
      </div>

      <div className="bg-indigo-50 p-6 sm:p-10 rounded-[3rem] border-8 border-indigo-100 shadow-inner inline-block mx-auto mb-8">
        <div className="grid grid-cols-12 gap-1 sm:gap-3">
          {grid.map((row, r) => row.map((char, c) => {
            const isStart = selection?.start.r === r && selection?.start.c === c;
            return (
              <button
                key={`${r}-${c}`}
                onClick={() => handleCellClick(r, c)}
                className={`w-10 h-10 sm:w-16 sm:h-16 flex items-center justify-center font-black text-3xl sm:text-5xl rounded-2xl transition-all lowercase ${
                  isStart ? 'bg-indigo-500 text-white scale-125 shadow-2xl z-10' : 'hover:bg-indigo-200 text-indigo-900 active:scale-75'
                }`}
              >
                {char}
              </button>
            );
          }))}
        </div>
      </div>

      <p className="text-indigo-300 font-bold text-xl uppercase tracking-widest italic animate-pulse">
        ✨ Tap the start and end of a word! ✨
      </p>
    </div>
  );
};

export default WordSearch;
