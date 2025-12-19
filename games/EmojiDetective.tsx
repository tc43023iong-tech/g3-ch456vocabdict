
import React, { useState, useMemo } from 'react';
import { WORDS, POKEMON_SPRITES } from '../constants';

const EmojiDetective: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentWord = WORDS[currentIdx];
  const options = useMemo(() => {
    const wrong = WORDS.filter(w => w.en !== currentWord.en).sort(() => 0.5 - Math.random()).slice(0, 3);
    return [currentWord, ...wrong].sort(() => 0.5 - Math.random());
  }, [currentIdx]);

  const handleGuess = (wordEn: string) => {
    if (wordEn === currentWord.en) {
      setFeedback('correct');
      setTimeout(() => {
        setFeedback(null);
        if (currentIdx < WORDS.length - 1) {
          setCurrentIdx(currentIdx + 1);
        } else {
          onFinish();
        }
      }, 800);
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 800);
    }
  };

  return (
    <div className="w-full max-w-lg bg-white p-8 rounded-[3rem] shadow-2xl text-center border-t-8 border-blue-400 relative overflow-hidden">
      <div className="absolute -right-4 -top-4 w-32 opacity-20 rotate-12">
        <img src={POKEMON_SPRITES.squirtle} alt="mascot" />
      </div>
      
      <div className="flex items-center justify-center gap-3 mb-2">
        <img src={POKEMON_SPRITES.squirtle} className="w-12 h-12 object-contain" alt="" />
        <h3 className="text-2xl font-black text-blue-600 uppercase tracking-widest">Detective Time 🕵️</h3>
      </div>
      
      <div className="mb-6 inline-block bg-blue-100 px-4 py-1 rounded-full text-blue-800 font-black text-sm uppercase tracking-widest">
        Word {currentIdx + 1} of {WORDS.length}
      </div>

      <div className="text-[120px] mb-8 bg-blue-50 p-10 rounded-[4rem] inline-block shadow-inner border-2 border-blue-100 floating">
        {currentWord.emoji}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleGuess(opt.en)}
            className="p-6 bg-blue-100 hover:bg-blue-400 hover:text-white rounded-[2rem] font-black text-2xl transition-all active:scale-95 shadow-md border-b-4 border-blue-200 hover:border-blue-500 text-blue-800"
          >
            {opt.en}
          </button>
        ))}
      </div>

      {feedback && (
        <div className={`mt-8 text-4xl font-black animate-bounce ${feedback === 'correct' ? 'text-green-500' : 'text-red-500'}`}>
          {feedback === 'correct' ? '✨ AWESOME! ✨' : 'Try Again! ❌'}
        </div>
      )}
    </div>
  );
};

export default EmojiDetective;
