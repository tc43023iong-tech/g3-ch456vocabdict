
import React, { useState, useEffect } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const GRID_SIZE = 10; 

interface Cell {
  r: number;
  c: number;
}

interface PlacedWord {
  word: string;
  cells: Cell[];
}

const WordSearch: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [grid, setGrid] = useState<string[][]>([]);
  const [foundWords, setFoundWords] = useState<Set<string>>(new Set());
  const [selection, setSelection] = useState<{ start: Cell, end: Cell | null } | null>(null);
  const [targetWords, setTargetWords] = useState<string[]>([]);
  const [wordLocations, setWordLocations] = useState<PlacedWord[]>([]);

  useEffect(() => {
    const eligibleWords = WORDS.filter(w => w.en.replace(/\s/g, '').length <= GRID_SIZE);
    const list = eligibleWords
      .sort(() => 0.5 - Math.random())
      .slice(0, 5)
      .map(w => w.en.replace(/\s/g, '').toLowerCase());
    
    setTargetWords(list);
    
    let newGrid = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(''));
    let locations: PlacedWord[] = [];
    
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
        let wordCells: Cell[] = [];
        for (let i = 0; i < word.length; i++) {
          const rr = direction === 'V' ? r + i : r;
          const cc = direction === 'H' ? c + i : c;
          if (newGrid[rr][cc] !== '' && newGrid[rr][cc] !== word[i]) {
            canPlace = false;
            break;
          }
          wordCells.push({ r: rr, c: cc });
        }

        if (canPlace) {
          wordCells.forEach((cell, i) => {
            newGrid[cell.r][cell.c] = word[i];
          });
          locations.push({ word, cells: wordCells });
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
    setWordLocations(locations);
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

  const getSelectedWord = (start: Cell, end: Cell) => {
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

  // Allow clicking the word in the list to "solve" it
  const handleRevealWord = (word: string) => {
    if (!foundWords.has(word)) {
      setFoundWords(prev => new Set(prev).add(word));
    }
  };

  const isCellInFoundWord = (r: number, c: number) => {
    return wordLocations.some(pw => 
      foundWords.has(pw.word) && pw.cells.some(cell => cell.r === r && cell.c === c)
    );
  };

  useEffect(() => {
    if (foundWords.size === targetWords.length && targetWords.length > 0) {
      setTimeout(onFinish, 1500);
    }
  }, [foundWords, targetWords, onFinish]);

  return (
    <div className="w-full max-w-6xl bg-white p-10 rounded-[4rem] shadow-2xl border-t-[12px] border-indigo-400 text-center mx-auto">
      <div className="flex items-center justify-center gap-6 mb-6">
        <img src={POKEMON_SPRITES.meowth} className="w-24 h-24 object-contain" alt="" />
        <h3 className="text-6xl font-black text-indigo-600 uppercase tracking-tighter">Word Hunter 🔍</h3>
      </div>

      <div className="mb-6 inline-block bg-indigo-100 px-10 py-3 rounded-full text-indigo-800 font-black text-2xl">
         🌟 Found: {foundWords.size} / {targetWords.length} 🌟
      </div>

      <div className="flex flex-wrap gap-4 justify-center mb-10">
        {targetWords.map(w => (
          <button
            key={w}
            onClick={() => handleRevealWord(w)}
            className={`px-10 py-5 rounded-[2.5rem] text-4xl font-black shadow-md border-4 transition-all lowercase flex items-center gap-3 ${
              foundWords.has(w) 
                ? 'bg-green-100 text-green-700 line-through border-green-400 scale-90 opacity-60' 
                : 'bg-indigo-50 text-indigo-600 border-indigo-100 hover:scale-105 hover:bg-indigo-100 active:scale-95'
            }`}
          >
            {w} {!foundWords.has(w) && <span className="text-xl opacity-50">💡</span>}
          </button>
        ))}
      </div>

      <div className="bg-indigo-50 p-6 sm:p-12 rounded-[4rem] border-8 border-indigo-100 shadow-inner inline-block mx-auto mb-8">
        <div className="grid grid-cols-10 gap-2 sm:gap-6">
          {grid.map((row, r) => row.map((char, c) => {
            const isStart = selection?.start.r === r && selection?.start.c === c;
            const isFound = isCellInFoundWord(r, c);
            
            return (
              <button
                key={`${r}-${c}`}
                onClick={() => handleCellClick(r, c)}
                className={`w-12 h-12 sm:w-24 sm:h-24 flex items-center justify-center font-black text-4xl sm:text-7xl rounded-2xl transition-all lowercase ${
                  isStart 
                    ? 'bg-indigo-500 text-white scale-110 shadow-2xl z-10' 
                    : isFound 
                      ? 'bg-green-400 text-white shadow-md' 
                      : 'hover:bg-indigo-200 text-indigo-900 active:scale-75'
                }`}
              >
                {char}
              </button>
            );
          }))}
        </div>
      </div>

      <p className="text-indigo-300 font-bold text-2xl uppercase tracking-widest italic animate-pulse">
        ✨ Tap the start and end of a word! Tap the list items for a hint! ✨
      </p>
    </div>
  );
};

export default WordSearch;
