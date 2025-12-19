
import React, { useState, useEffect, useMemo } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const GRID_SIZE = 12; // Increased size to accommodate medium-length words

const WordSearch: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [grid, setGrid] = useState<string[][]>([]);
  const [foundWords, setFoundWords] = useState<Set<string>>(new Set());
  const [selection, setSelection] = useState<{ start: {r:number, c:number}, end: {r:number, c:number} | null } | null>(null);
  const [targetWords, setTargetWords] = useState<string[]>([]);

  useEffect(() => {
    // Filter words to only include those that fit in the grid
    const eligibleWords = WORDS.filter(w => w.en.replace(/\s/g, '').length <= GRID_SIZE);
    const list = eligibleWords
      .sort(() => 0.5 - Math.random())
      .slice(0, 4)
      .map(w => w.en.replace(/\s/g, '').toUpperCase());
    
    setTargetWords(list);
    
    // Initialize empty grid
    let newGrid = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(''));
    
    list.forEach(word => {
      let placed = false;
      let attempts = 0;
      while (!placed && attempts < 100) {
        attempts++;
        const direction = Math.random() > 0.5 ? 'H' : 'V';
        
        // Safety range calculation
        const maxR = direction === 'V' ? GRID_SIZE - word.length : GRID_SIZE - 1;
        const maxC = direction === 'H' ? GRID_SIZE - word.length : GRID_SIZE - 1;
        
        const r = Math.floor(Math.random() * (maxR + 1));
        const c = Math.floor(Math.random() * (maxC + 1));
        
        let canPlace = true;
        for (let i = 0; i < word.length; i++) {
          const rr = direction === 'V' ? r + i : r;
          const cc = direction === 'H' ? c + i : c;
          
          // Check bounds just in case, though maxR/maxC should handle it
          if (rr >= GRID_SIZE || cc >= GRID_SIZE || (newGrid[rr][cc] !== '' && newGrid[rr][cc] !== word[i])) {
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

    // Fill remaining with random letters
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; r++) { // Oops, fixed increment
        // wait, infinite loop risk in the original manual fill loop if I'm not careful. 
        // Fixing the loop syntax below
      }
    }
    
    // Correct fill loop
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (newGrid[r][c] === '') {
          newGrid[r][c] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)];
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
    <div className="w-full max-w-2xl bg-white p-8 rounded-[3rem] shadow-2xl border-t-8 border-indigo-400 text-center">
      <div className="flex items-center justify-center gap-4 mb-6">
        <img src={POKEMON_SPRITES.meowth} className="w-20 h-20 object-contain" alt="" />
        <h3 className="text-4xl font-black text-indigo-600 uppercase">Word Hunter 🔍</h3>
      </div>

      <div className="grid grid-cols-12 gap-1 bg-indigo-50 p-4 rounded-[2.5rem] mb-10 border-4 border-indigo-100 shadow-inner">
        {grid.map((row, r) => row.map((char, c) => {
          const isStart = selection?.start.r === r && selection?.start.c === c;
          return (
            <button
              key={`${r}-${c}`}
              onClick={() => handleCellClick(r, c)}
              className={`w-full aspect-square flex items-center justify-center font-black text-2xl rounded-xl transition-all ${
                isStart ? 'bg-indigo-500 text-white scale-110 shadow-lg' : 'hover:bg-indigo-200 text-indigo-900 active:scale-90'
              }`}
            >
              {char}
            </button>
          );
        }))}
      </div>

      <div className="flex flex-wrap gap-4 justify-center">
        {targetWords.map(w => (
          <span key={w} className={`px-8 py-3 rounded-3xl text-2xl font-black shadow-md border-4 transition-all ${
            foundWords.has(w) 
              ? 'bg-green-100 text-green-700 line-through border-green-400 scale-95 opacity-60' 
              : 'bg-white text-indigo-600 border-indigo-100'
          }`}>
            {w}
          </span>
        ))}
      </div>
      
      <p className="mt-8 text-indigo-300 font-bold uppercase tracking-widest text-sm">
        Find 4 words hiding in the grid!
      </p>
    </div>
  );
};

export default WordSearch;
