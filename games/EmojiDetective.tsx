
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
    <div className="w-full max-w-4xl bg-white p-12 rounded-[4rem] shadow-2xl text-center border-t-[12px] border-blue-400 relative overflow-hidden mx-auto">
      <div className="absolute -right-6 -top-6 w-48 opacity-10 rotate-12">
        <img src={POKEMON_SPRITES.squirtle} alt="mascot" />
      </div>
      
      <div className="flex items-center justify-center gap-6 mb-6">
        <img src={POKEMON_SPRITES.squirtle} className="w-24 h-24 object-contain animate-float" alt="" />
        <h3 className="text-4xl font-black text-blue-600 uppercase tracking-tighter">Emoji Detective 🕵️</h3>
      </div>
      
      <div className="mb-10 inline-block bg-blue-100 px-8 py-2 rounded-full text-blue-800 font-black text-lg">
        Case {currentIdx + 1} of {WORDS.length} 🔍
      </div>

      <div className="text-[180px] mb-12 bg-blue-50 p-16 rounded-[5rem] inline-block shadow-inner border-4 border-blue-100 transition-transform hover:rotate-3">
        {currentWord.emoji}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleGuess(opt.en)}
            className="p-8 bg-blue-50 hover:bg-blue-500 hover:text-white rounded-[3rem] font-black text-3xl transition-all active:scale-95 shadow-lg border-b-8 border-blue-200 hover:border-blue-600 text-blue-900 lowercase"
          >
            {opt.en}
          </button>
        ))}
      </div>

      {feedback && (
        <div className={`mt-10 text-5xl font-black animate-bounce ${feedback === 'correct' ? 'text-green-500' : 'text-red-500'}`}>
          {feedback === 'correct' ? '✨ YOU GOT IT! ✨' : 'Try Again! ❌'}
        </div>
      )}
    </div>
  );
};

export default EmojiDetective;
