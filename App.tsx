
import React, { useState, useEffect } from 'react';
import { GameType, Furniture } from './types';
import WordList from './components/WordList';
import TreeHouse from './components/TreeHouse';
import EmojiDetective from './games/EmojiDetective';
import MatchingGame from './games/MatchingGame';
import SpellingBee from './games/SpellingBee';
import FillBlank from './games/FillBlank';
import BubblePop from './games/BubblePop';
import WordSearch from './games/WordSearch';
import PokemonBattle from './games/PokemonBattle';
import RainGame from './games/RainGame';
import MemoryGame from './games/MemoryGame';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<GameType>('LIST');
  const [completedGames, setCompletedGames] = useState<Set<GameType>>(new Set());
  const [unlockedFurnitureCount, setUnlockedFurnitureCount] = useState(0);

  const handleComplete = (game: GameType) => {
    if (!completedGames.has(game)) {
      setCompletedGames(prev => {
        const next = new Set(prev);
        next.add(game);
        return next;
      });
      setUnlockedFurnitureCount(prev => prev + 2);
    }
    setActiveScreen('TREEHOUSE');
  };

  const navItems: { type: GameType; label: string; icon: string }[] = [
    { type: 'LIST', label: 'Word List', icon: '📖' },
    { type: 'TREEHOUSE', label: 'Treehouse', icon: '🏡' },
    { type: 'EMOJI_DETECTIVE', label: 'Emoji Detective', icon: '🕵️' },
    { type: 'MATCHING', label: 'Matching', icon: '🔗' },
    { type: 'SPELLING_BEE', label: 'Spelling Bee', icon: '🐝' },
    { type: 'FILL_BLANK', label: 'Fill Blanks', icon: '📝' },
    { type: 'BUBBLE_POP', label: 'Bubble Pop', icon: '🫧' },
    { type: 'WORD_SEARCH', label: 'Word Search', icon: '🔍' },
    { type: 'POKEMON_BATTLE', label: 'Poke Battle', icon: '⚔️' },
    { type: 'RAIN_GAME', label: 'Rain Game', icon: '🌧️' },
    { type: 'MEMORY_GAME', label: 'Memory', icon: '🧠' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center bg-green-50 p-4 pb-24">
      <header className="w-full max-w-2xl bg-white rounded-3xl p-6 mb-8 text-center border-b-4 border-green-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-200 via-pink-200 to-yellow-200"></div>
        <h1 className="text-3xl font-bold text-green-600 mb-2">✨ English Adventure ✨</h1>
        <p className="text-green-500 font-medium italic">Grade 3 Dictionary Fun!</p>
        <div className="mt-4 flex justify-center gap-2">
           <span className="bg-yellow-100 px-3 py-1 rounded-full text-sm font-bold text-yellow-700">🏆 Games: {completedGames.size}</span>
           <span className="bg-blue-100 px-3 py-1 rounded-full text-sm font-bold text-blue-700">🪑 Furniture: {unlockedFurnitureCount}</span>
        </div>
      </header>

      <main className="w-full max-w-4xl flex flex-col items-center">
        {activeScreen === 'LIST' && <WordList />}
        {activeScreen === 'TREEHOUSE' && <TreeHouse unlockedCount={unlockedFurnitureCount} />}
        {activeScreen === 'EMOJI_DETECTIVE' && <EmojiDetective onFinish={() => handleComplete('EMOJI_DETECTIVE')} />}
        {activeScreen === 'MATCHING' && <MatchingGame onFinish={() => handleComplete('MATCHING')} />}
        {activeScreen === 'SPELLING_BEE' && <SpellingBee onFinish={() => handleComplete('SPELLING_BEE')} />}
        {activeScreen === 'FILL_BLANK' && <FillBlank onFinish={() => handleComplete('FILL_BLANK')} />}
        {activeScreen === 'BUBBLE_POP' && <BubblePop onFinish={() => handleComplete('BUBBLE_POP')} />}
        {activeScreen === 'WORD_SEARCH' && <WordSearch onFinish={() => handleComplete('WORD_SEARCH')} />}
        {activeScreen === 'POKEMON_BATTLE' && <PokemonBattle onFinish={() => handleComplete('POKEMON_BATTLE')} />}
        {activeScreen === 'RAIN_GAME' && <RainGame onFinish={() => handleComplete('RAIN_GAME')} />}
        {activeScreen === 'MEMORY_GAME' && <MemoryGame onFinish={() => handleComplete('MEMORY_GAME')} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-2 flex justify-around overflow-x-auto gap-4 md:gap-8 z-50 cute-shadow">
        {navItems.map(item => (
          <button
            key={item.type}
            onClick={() => setActiveScreen(item.type)}
            className={`flex flex-col items-center min-w-[60px] p-2 rounded-xl transition-all ${
              activeScreen === item.type ? 'bg-green-100 scale-110' : 'opacity-60 hover:opacity-100'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-[10px] font-bold mt-1 text-green-800 whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
