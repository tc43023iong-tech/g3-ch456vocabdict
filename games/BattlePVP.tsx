
import React, { useState, useEffect, useMemo } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const ROUNDS_PER_GAME = 5;

const BattlePVP: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [currentRound, setCurrentRound] = useState(0);
  const [scores, setScores] = useState<{ p1: number; p2: number }>({ p1: 0, p2: 0 });
  const [roundWinner, setRoundWinner] = useState<number | null>(null);
  const [gameWinner, setGameWinner] = useState<number | null>(null);
  const [roundLocked, setRoundLocked] = useState(false);

  // Pick 5 unique words for this session
  const gameWords = useMemo(() => {
    return [...WORDS].sort(() => 0.5 - Math.random()).slice(0, ROUNDS_PER_GAME);
  }, []);

  const currentWord = gameWords[currentRound];

  // Generate 4 unique choices including the correct one
  const options = useMemo(() => {
    const correct = currentWord;
    const distractors = WORDS
      .filter(w => w.id !== currentWord.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    return [correct, ...distractors].sort(() => 0.5 - Math.random());
  }, [currentRound, gameWords]);

  const handleChoice = (player: number, wordId: number) => {
    if (roundLocked) return;

    if (wordId === currentWord.id) {
      setRoundLocked(true);
      setRoundWinner(player);
      
      const newScores = { ...scores };
      if (player === 1) newScores.p1 += 1;
      else newScores.p2 += 1;
      setScores(newScores);

      setTimeout(() => {
        if (currentRound < ROUNDS_PER_GAME - 1) {
          setCurrentRound(prev => prev + 1);
          setRoundWinner(null);
          setRoundLocked(false);
        } else {
          setGameWinner(newScores.p1 > newScores.p2 ? 1 : newScores.p2 > newScores.p1 ? 2 : 0);
        }
      }, 1500);
    }
  };

  if (gameWinner !== null) {
    return (
      <div className="w-full max-w-4xl bg-white p-12 rounded-[5rem] shadow-2xl text-center border-t-[20px] border-yellow-400 mx-auto animate-in zoom-in duration-500">
        <h2 className="text-7xl font-black text-yellow-600 mb-8 uppercase">Game Over!</h2>
        <div className="flex justify-center gap-12 mb-12">
          <div className={`p-8 rounded-[3rem] border-8 ${gameWinner === 1 ? 'bg-blue-100 border-blue-400' : 'bg-gray-50 border-gray-200 opacity-50'}`}>
            <img src={POKEMON_SPRITES.pikachu} className="w-32 h-32 mb-4 mx-auto" alt="" />
            <p className="text-3xl font-black text-blue-800">P1: {scores.p1}</p>
          </div>
          <div className={`p-8 rounded-[3rem] border-8 ${gameWinner === 2 ? 'bg-red-100 border-red-400' : 'bg-gray-50 border-gray-200 opacity-50'}`}>
            <img src={POKEMON_SPRITES.eevee} className="w-32 h-32 mb-4 mx-auto" alt="" />
            <p className="text-3xl font-black text-red-800">P2: {scores.p2}</p>
          </div>
        </div>
        <p className="text-5xl font-black text-green-600 mb-10 italic">
          {gameWinner === 0 ? "It's a Draw! 🤝" : gameWinner === 1 ? "Player 1 Wins! 🏆" : "Player 2 Wins! 🏆"}
        </p>
        <button 
          onClick={onFinish}
          className="px-16 py-6 bg-green-500 text-white rounded-full text-4xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all"
        >
          Collect Reward! 🌳
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl flex flex-row gap-4 mx-auto select-none min-h-[600px]">
      {/* Player 1 Zone (Left) */}
      <div className="flex-1 bg-blue-50 p-8 rounded-[4rem] border-8 border-blue-100 flex flex-col items-center relative overflow-hidden shadow-lg">
         <div className="absolute top-4 left-4">
            <span className="text-blue-300 font-black text-xl uppercase tracking-widest">Player 1</span>
         </div>
         <div className="mt-8 mb-8 flex items-center gap-4 bg-white/80 px-8 py-3 rounded-full shadow-sm">
            <img src={POKEMON_SPRITES.pikachu} className="w-16 h-16" alt="" />
            <span className="text-5xl font-black text-blue-600">{scores.p1}</span>
         </div>
         <div className="grid grid-cols-1 gap-4 w-full max-w-sm flex-1 justify-center content-center">
           {options.map((opt) => (
             <button
               key={opt.id}
               onClick={() => handleChoice(1, opt.id)}
               className={`p-6 bg-white rounded-[2.5rem] font-black text-2xl shadow-lg border-4 transition-all active:scale-90 h-24 flex items-center justify-center ${
                 roundWinner === 1 && opt.id === currentWord.id ? 'bg-green-400 border-green-600 text-white animate-bounce shadow-green-200 shadow-xl' : 'border-blue-100 text-blue-800 hover:bg-blue-100'
               }`}
             >
               {opt.zh}
             </button>
           ))}
         </div>
      </div>

      {/* Middle Status / Word Display (Center) */}
      <div className="w-64 sm:w-80 flex flex-col items-center justify-center py-6 bg-white rounded-[4rem] shadow-2xl border-4 border-yellow-200 z-10 relative">
         <div className="absolute -top-10 text-6xl floating">✨</div>
         <div className="absolute -bottom-10 text-6xl floating" style={{animationDelay: '1s'}}>🌈</div>
         
         <div className="bg-yellow-100 px-6 py-2 rounded-full mb-6">
            <p className="text-yellow-700 font-black text-lg uppercase tracking-widest">Round {currentRound + 1}/5</p>
         </div>

         <div className="flex flex-col items-center gap-4">
            <p className="text-6xl drop-shadow-sm">{currentWord.emoji}</p>
            <h3 className="text-6xl sm:text-7xl font-black text-slate-800 lowercase tracking-tighter text-center px-4 leading-none">{currentWord.en}</h3>
         </div>
         
         {roundWinner && (
           <div className={`absolute inset-0 flex flex-col items-center justify-center bg-white/95 rounded-[4rem] animate-in zoom-in duration-300 z-20`}>
              <span className={`text-8xl mb-4`}>{roundWinner === 1 ? '⚡' : '🔥'}</span>
              <span className={`text-4xl font-black text-center px-4 leading-tight ${roundWinner === 1 ? 'text-blue-600' : 'text-red-600'}`}>
                {roundWinner === 1 ? 'PLAYER 1 POINT!' : 'PLAYER 2 POINT!'}
              </span>
           </div>
         )}
      </div>

      {/* Player 2 Zone (Right) */}
      <div className="flex-1 bg-red-50 p-8 rounded-[4rem] border-8 border-red-100 flex flex-col items-center relative overflow-hidden shadow-lg">
         <div className="absolute top-4 right-4">
            <span className="text-red-300 font-black text-xl uppercase tracking-widest text-right block w-full">Player 2</span>
         </div>
         <div className="mt-8 mb-8 flex items-center gap-4 bg-white/80 px-8 py-3 rounded-full shadow-sm">
            <img src={POKEMON_SPRITES.eevee} className="w-16 h-16" alt="" />
            <span className="text-5xl font-black text-red-600">{scores.p2}</span>
         </div>
         <div className="grid grid-cols-1 gap-4 w-full max-w-sm flex-1 justify-center content-center">
           {options.map((opt) => (
             <button
               key={opt.id}
               onClick={() => handleChoice(2, opt.id)}
               className={`p-6 bg-white rounded-[2.5rem] font-black text-2xl shadow-lg border-4 transition-all active:scale-90 h-24 flex items-center justify-center ${
                 roundWinner === 2 && opt.id === currentWord.id ? 'bg-green-400 border-green-600 text-white animate-bounce shadow-red-200 shadow-xl' : 'border-red-100 text-red-800 hover:bg-red-100'
               }`}
             >
               {opt.zh}
             </button>
           ))}
         </div>
      </div>
    </div>
  );
};

export default BattlePVP;
