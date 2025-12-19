
import { WordItem, Furniture } from './types';

export const POKEMON_SPRITES = {
  bulbasaur: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
  squirtle: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
  pikachu: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
  eevee: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png",
  snorlax: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png",
  politoed: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/186.png",
  psyduck: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/54.png",
  meowth: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/52.png",
  beedrill: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/15.png",
  charizard: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
  vaporeon: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/134.png",
  jigglypuff: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png"
};

export const WORDS: WordItem[] = [
  { id: 1, en: "shopping centre", zh: "購物中心", emoji: "🛍️", sentence: "I like to go to the ___." },
  { id: 2, en: "café", zh: "咖啡館", emoji: "☕", sentence: "Let's drink juice at the ___." },
  { id: 3, en: "have afternoon tea", zh: "喝下午茶", emoji: "🍵🍰", sentence: "They like to ___ at 3 PM." },
  { id: 4, en: "restaurant", zh: "餐廳", emoji: "🍴", sentence: "We eat dinner at a nice ___." },
  { id: 5, en: "eat dim sum", zh: "吃點心", emoji: "🥟", sentence: "My family loves to ___." },
  { id: 6, en: "hotel", zh: "酒店", emoji: "🏨", sentence: "We stay in a big ___ during holiday." },
  { id: 7, en: "have a buffet lunch", zh: "吃自助午餐", emoji: "🍱", sentence: "I am hungry, let's ___." },
  { id: 8, en: "cinema", zh: "電影院", emoji: "🎬", sentence: "We watch movies at the ___." },
  { id: 9, en: "watch a film", zh: "看電影", emoji: "🎥", sentence: "I want to ___ tonight." },
  { id: 10, en: "book shop", zh: "書店", emoji: "📚", sentence: "I buy books at the ___." },
  { id: 11, en: "buy a comic", zh: "買漫畫書", emoji: "🦸‍♂️📖", sentence: "Can I ___ at the book shop?" },
  { id: 12, en: "sweet shop", zh: "糖果店", emoji: "🍭", sentence: "The ___ smells like sugar." },
  { id: 13, en: "buy sweets and chocolates", zh: "買糖果和巧克力", emoji: "🍫🍬", sentence: "Children love to ___." },
  { id: 14, en: "gift shop", zh: "禮品店", emoji: "🎁", sentence: "I buy a present at the ___." },
  { id: 15, en: "buy a card", zh: "買卡片", emoji: "✉️", sentence: "I need to ___ for my friend." },
  { id: 16, en: "sportswear shop", zh: "運動用品店", emoji: "👟👕", sentence: "I buy a jersey at the ___." },
  { id: 17, en: "buy trainers", zh: "買運動鞋", emoji: "👟", sentence: "I need to ___ for PE lesson." },
  { id: 18, en: "clothes shop", zh: "服裝店", emoji: "👕👗", sentence: "The ___ has many shirts." },
  { id: 19, en: "buy jeans", zh: "買牛仔褲", emoji: "👖", sentence: "I want to ___." },
  { id: 20, en: "worry", zh: "擔心", emoji: "😟", sentence: "Don't ___, everything is okay." },
  { id: 21, en: "pick fruit", zh: "摘水果", emoji: "🍎🧺", sentence: "Let's go to the farm and ___." },
  { id: 22, en: "feed animals", zh: "餵動物", emoji: "🍎🐎", sentence: "We can ___ at the zoo." },
  { id: 23, en: "ride a horse", zh: "騎馬", emoji: "🏇", sentence: "It is fun to ___." },
  { id: 24, en: "look at shells", zh: "看貝殼", emoji: "🐚", sentence: "We walk on the beach and ___." },
  { id: 25, en: "go swimming", zh: "去游泳", emoji: "🏊", sentence: "I ___ in the pool." },
  { id: 26, en: "have a picnic", zh: "去野餐", emoji: "🧺🌳", sentence: "Let's ___ in the park." },
  { id: 27, en: "go camping", zh: "去露營", emoji: "⛺", sentence: "We sleep in a tent when we ___." },
  { id: 28, en: "real", zh: "真實的", emoji: "✅", sentence: "Is that a ___ dragon?" },
  { id: 29, en: "no way", zh: "沒門/不可能", emoji: "❌", sentence: "___! That is impossible!" },
  { id: 30, en: "busy", zh: "忙碌", emoji: "跑🏃💨", sentence: "My dad is very ___ at work." },
  { id: 31, en: "phone", zh: "電話", emoji: "📱", sentence: "I call my mom with my ___." },
  { id: 32, en: "use", zh: "使用", emoji: "🖱️", sentence: "I ___ a computer for homework." },
  { id: 33, en: "outing", zh: "郊遊", emoji: "🚌🏞️", sentence: "We go on a school ___." },
  { id: 34, en: "ham", zh: "火腿", emoji: "🍖", sentence: "I put ___ in my sandwich." },
  { id: 35, en: "rice", zh: "米飯", emoji: "🍚", sentence: "I eat ___ every day." },
  { id: 36, en: "soup", zh: "湯", emoji: "🥣", sentence: "The chicken ___ is hot." },
  { id: 37, en: "salt", zh: "鹽", emoji: "🧂", sentence: "Put some ___ in the soup." },
  { id: 38, en: "butter", zh: "牛油", emoji: "🧈", sentence: "I put ___ on my toast." },
  { id: 39, en: "jam", zh: "果醬", emoji: "🍓🍯", sentence: "I like strawberry ___." },
  { id: 40, en: "noodles", zh: "麵條", emoji: "🍜", sentence: "I use chopsticks to eat ___." },
  { id: 41, en: "onions", zh: "洋蔥", emoji: "🧅", sentence: "___ make me cry when I cut them." },
  { id: 42, en: "cheese", zh: "芝士", emoji: "🧀", sentence: "The mouse loves ___." },
  { id: 43, en: "congee", zh: "粥", emoji: "🍲", sentence: "I eat ___ when I am sick." },
  { id: 44, en: "sugar", zh: "糖", emoji: "🍬🧂", sentence: "I put ___ in my tea." },
  { id: 45, en: "a lot of", zh: "許多", emoji: "♾️", sentence: "There are ___ people in the park." }
];

export const FURNITURE_LIST: Furniture[] = [
  { id: 'f1', name: 'Sofa', emoji: '🛋️' },
  { id: 'f2', name: 'Bed', emoji: '🛏️' },
  { id: 'f3', name: 'Table', emoji: '🏷️' },
  { id: 'f4', name: 'Chair', emoji: '🪑' },
  { id: 'f5', name: 'Lamp', emoji: '💡' },
  { id: 'f6', name: 'Plant', emoji: '🪴' },
  { id: 'f7', name: 'Rug', emoji: '🧶' },
  { id: 'f8', name: 'Painting', emoji: '🖼️' },
  { id: 'f9', name: 'TV', emoji: '📺' },
  { id: 'f10', name: 'Bookshelf', emoji: '📚' },
  { id: 'f11', name: 'Window', emoji: '🪟' },
  { id: 'f12', name: 'Door', emoji: '🚪' },
  { id: 'f13', name: 'Toy Box', emoji: '🧸' },
  { id: 'f14', name: 'Piano', emoji: '🎹' },
  { id: 'f15', name: 'Aquarium', emoji: '🐠' },
  { id: 'f16', name: 'Clock', emoji: '⏰' },
  { id: 'f17', name: 'Fan', emoji: '🌬️' },
  { id: 'f18', name: 'Mirror', emoji: '🪞' }
];

export const POKEMON_IDS = [1, 4, 7, 25, 39, 52, 54, 133, 143, 150, 151, 186, 249, 250, 384];
export const POKEMON_IMAGE_LIST = POKEMON_IDS.map(id => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`);
