
import React, { useState } from 'react';
import { GameType } from './types';
import WordList from './components/WordList';
import TreeHouse from './components/TreeHouse';
import EmojiDetective from './games/EmojiDetective';
import MatchingGame from './games/MatchingGame';
import SpellingBee from './games/SpellingBee';
import FillBlank from './games/FillBlank';
import BubblePop from './games/BubblePop';
import WordSearch from './games/WordSearch';
import MemoryGame from './games/MemoryGame';
import BattlePVP from './games/BattlePVP';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<GameType>('LIST');
  const [completedGames, setCompletedGames] = useState<Set<GameType>>(new Set());

  const handleComplete = (game: GameType) => {
    if (!completedGames.has(game)) {
      setCompletedGames(prev => {
        const next = new Set(prev);
        next.add(game);
        return next;
      });
    }
    setActiveScreen('TREEHOUSE'); 
  };

  const navItems: { type: GameType; label: string; icon: string }[] = [
    { type: 'LIST', label: 'Words', icon: '📖' },
    { type: 'TREEHOUSE', label: 'Reward', icon: '🌳' },
    { type: 'BATTLE_PVP', label: '1vs1', icon: '⚔️' },
    { type: 'EMOJI_DETECTIVE', label: 'Detective', icon: '🕵️' },
    { type: 'MATCHING', label: 'Match', icon: '🔗' },
    { type: 'SPELLING_BEE', label: 'Spelling', icon: '🐝' },
    { type: 'FILL_BLANK', label: 'Quiz', icon: '📝' },
    { type: 'BUBBLE_POP', label: 'Bubble', icon: '🫧' },
    { type: 'WORD_SEARCH', label: 'Hunter', icon: '🔍' },
    { type: 'MEMORY_GAME', label: 'Brain', icon: '🧠' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center bg-green-50 p-4 pb-28">
      <header className="w-full max-w-5xl bg-white rounded-3xl p-6 mb-8 text-center border-b-4 border-green-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-200 via-pink-200 to-yellow-200"></div>
        <h1 className="text-4xl font-black text-green-600 mb-2">✨ Super English Adventure ✨</h1>
        <p className="text-green-500 font-bold italic">Learning is Fun! Grade 3 Dictionary</p>
        <div className="mt-4 flex justify-center gap-4">
           <span className="bg-yellow-100 px-6 py-2 rounded-full text-lg font-black text-yellow-700 shadow-sm">🏆 Reward Progress: {completedGames.size} / 8</span>
        </div>
      </header>

      <main className="w-full max-w-6xl flex flex-col items-center">
        {activeScreen === 'LIST' && <WordList />}
        {activeScreen === 'TREEHOUSE' && <TreeHouse unlockedCount={completedGames.size} />}
        {activeScreen === 'EMOJI_DETECTIVE' && <EmojiDetective onFinish={() => handleComplete('EMOJI_DETECTIVE')} />}
        {activeScreen === 'MATCHING' && <MatchingGame onFinish={() => handleComplete('MATCHING')} />}
        {activeScreen === 'SPELLING_BEE' && <SpellingBee onFinish={() => handleComplete('SPELLING_BEE')} />}
        {activeScreen === 'FILL_BLANK' && <FillBlank onFinish={() => handleComplete('FILL_BLANK')} />}
        {activeScreen === 'BUBBLE_POP' && <BubblePop onFinish={() => handleComplete('BUBBLE_POP')} />}
        {activeScreen === 'WORD_SEARCH' && <WordSearch onFinish={() => handleComplete('WORD_SEARCH')} />}
        {activeScreen === 'MEMORY_GAME' && <MemoryGame onFinish={() => handleComplete('MEMORY_GAME')} />}
        {activeScreen === 'BATTLE_PVP' && <BattlePVP onFinish={() => handleComplete('BATTLE_PVP')} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-green-100 p-3 flex justify-around overflow-x-auto gap-2 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        {navItems.map(item => (
          <button
            key={item.type}
            onClick={() => setActiveScreen(item.type)}
            className={`flex flex-col items-center min-w-[70px] px-3 py-2 rounded-2xl transition-all ${
              activeScreen === item.type ? 'bg-green-100 scale-105 shadow-inner ring-2 ring-green-200' : 'opacity-70 hover:opacity-100 hover:bg-gray-50'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-[11px] font-black mt-1 text-green-800 whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
