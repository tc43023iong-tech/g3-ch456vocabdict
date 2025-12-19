
export interface WordItem {
  id: number;
  en: string;
  zh: string;
  emoji: string;
  sentence?: string;
}

export type GameType = 
  | 'LIST' 
  | 'TREEHOUSE'
  | 'EMOJI_DETECTIVE' 
  | 'MATCHING' 
  | 'SPELLING_BEE' 
  | 'FILL_BLANK' 
  | 'BUBBLE_POP'
  | 'WORD_SEARCH'
  | 'POKEMON_BATTLE'
  | 'RAIN_GAME'
  | 'MEMORY_GAME';

export interface Furniture {
  id: string;
  name: string;
  emoji: string;
}
