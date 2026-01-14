
export interface WordItem {
  id: number;
  en: string;
  zh: string;
  emoji: string;
  sentence?: string;
}

export type GameType = 
  | 'LIST' 
  | 'EMOJI_DETECTIVE' 
  | 'MATCHING' 
  | 'SPELLING_BEE' 
  | 'FILL_BLANK' 
  | 'BUBBLE_POP'
  | 'WORD_SEARCH'
  | 'MEMORY_GAME'
  | 'BATTLE_PVP'
  | 'TREEHOUSE';
