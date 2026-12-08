export type WordId =
  | 'cat'
  | 'dog'
  | 'duck'
  | 'frog'
  | 'bear'
  | 'lion'
  | 'pig'
  | 'cow'
  | 'apple'
  | 'banana'
  | 'orange'
  | 'grape'
  | 'pear'
  | 'peach'
  | 'watermelon'
  | 'strawberry'
  | 'car'
  | 'bus'
  | 'train'
  | 'plane'
  | 'boat'
  | 'bike'
  | 'truck'
  | 'rocket'
  | 'red'
  | 'blue'
  | 'yellow'
  | 'green'
  | 'pink'
  | 'purple'
  | 'black'
  | 'white';

export type ThemeId = 'animals' | 'fruits' | 'vehicles' | 'colors';

export interface WordItem {
  id: WordId;
  word: string;
  zh: string;
  audioUrl: string;
  accentColor: string;
}

export interface ThemePack {
  id: ThemeId;
  titleEn: string;
  titleZh: string;
  coverWordId: WordId;
  cardBg: string;
  cardBorder: string;
  badgeBg: string;
  accent: string;
  words: WordItem[];
}

export const THEMES: ThemePack[] = [
  {
    id: 'vehicles',
    titleEn: 'Vehicles',
    titleZh: '交通工具',
    coverWordId: 'rocket',
    cardBg: 'from-sky-100 to-blue-50',
    cardBorder: 'border-sky-300',
    badgeBg: 'bg-sky-500',
    accent: '#0EA5E9',
    words: [
      { id: 'car', word: 'Car', zh: '小汽车', audioUrl: '/audio/car.mp3', accentColor: '#EF4444' },
      { id: 'bus', word: 'Bus', zh: '公交车', audioUrl: '/audio/bus.mp3', accentColor: '#F59E0B' },
      { id: 'train', word: 'Train', zh: '小火车', audioUrl: '/audio/train.mp3', accentColor: '#10B981' },
      { id: 'plane', word: 'Plane', zh: '飞机', audioUrl: '/audio/plane.mp3', accentColor: '#3B82F6' },
      { id: 'boat', word: 'Boat', zh: '小船', audioUrl: '/audio/boat.mp3', accentColor: '#06B6D4' },
      { id: 'bike', word: 'Bike', zh: '自行车', audioUrl: '/audio/bike.mp3', accentColor: '#8B5CF6' },
      { id: 'truck', word: 'Truck', zh: '大卡车', audioUrl: '/audio/truck.mp3', accentColor: '#F97316' },
      { id: 'rocket', word: 'Rocket', zh: '小火箭', audioUrl: '/audio/rocket.mp3', accentColor: '#EC4899' },
    ],
  },
  {
    id: 'animals',
    titleEn: 'Animals',
    titleZh: '可爱动物',
    coverWordId: 'lion',
    cardBg: 'from-amber-100 to-orange-50',
    cardBorder: 'border-amber-300',
    badgeBg: 'bg-amber-500',
    accent: '#F59E0B',
    words: [
      { id: 'cat', word: 'Cat', zh: '小猫', audioUrl: '/audio/cat.mp3', accentColor: '#F97316' },
      { id: 'dog', word: 'Dog', zh: '小狗', audioUrl: '/audio/dog.mp3', accentColor: '#D97706' },
      { id: 'duck', word: 'Duck', zh: '小鸭', audioUrl: '/audio/duck.mp3', accentColor: '#EAB308' },
      { id: 'frog', word: 'Frog', zh: '青蛙', audioUrl: '/audio/frog.mp3', accentColor: '#22C55E' },
      { id: 'bear', word: 'Bear', zh: '小熊', audioUrl: '/audio/bear.mp3', accentColor: '#B45309' },
      { id: 'lion', word: 'Lion', zh: '狮子', audioUrl: '/audio/lion.mp3', accentColor: '#F59E0B' },
      { id: 'pig', word: 'Pig', zh: '小猪', audioUrl: '/audio/pig.mp3', accentColor: '#EC4899' },
      { id: 'cow', word: 'Cow', zh: '奶牛', audioUrl: '/audio/cow.mp3', accentColor: '#64748B' },
    ],
  },
  {
    id: 'fruits',
    titleEn: 'Fruits',
    titleZh: '香甜水果',
    coverWordId: 'strawberry',
    cardBg: 'from-rose-100 to-pink-50',
    cardBorder: 'border-rose-300',
    badgeBg: 'bg-rose-500',
    accent: '#F43F5E',
    words: [
      { id: 'apple', word: 'Apple', zh: '苹果', audioUrl: '/audio/apple.mp3', accentColor: '#EF4444' },
      { id: 'banana', word: 'Banana', zh: '香蕉', audioUrl: '/audio/banana.mp3', accentColor: '#EAB308' },
      { id: 'orange', word: 'Orange', zh: '橙子', audioUrl: '/audio/orange.mp3', accentColor: '#F97316' },
      { id: 'grape', word: 'Grape', zh: '葡萄', audioUrl: '/audio/grape.mp3', accentColor: '#8B5CF6' },
      { id: 'pear', word: 'Pear', zh: '梨子', audioUrl: '/audio/pear.mp3', accentColor: '#84CC16' },
      { id: 'peach', word: 'Peach', zh: '桃子', audioUrl: '/audio/peach.mp3', accentColor: '#FB7185' },
      { id: 'watermelon', word: 'Watermelon', zh: '西瓜', audioUrl: '/audio/watermelon.mp3', accentColor: '#10B981' },
      { id: 'strawberry', word: 'Strawberry', zh: '草莓', audioUrl: '/audio/strawberry.mp3', accentColor: '#E11D48' },
    ],
  },
  {
    id: 'colors',
    titleEn: 'Colors',
    titleZh: '魔法颜色',
    coverWordId: 'purple',
    cardBg: 'from-violet-100 to-purple-50',
    cardBorder: 'border-violet-300',
    badgeBg: 'bg-violet-500',
    accent: '#8B5CF6',
    words: [
      { id: 'red', word: 'Red', zh: '红色', audioUrl: '/audio/red.mp3', accentColor: '#EF4444' },
      { id: 'blue', word: 'Blue', zh: '蓝色', audioUrl: '/audio/blue.mp3', accentColor: '#3B82F6' },
      { id: 'yellow', word: 'Yellow', zh: '黄色', audioUrl: '/audio/yellow.mp3', accentColor: '#EAB308' },
      { id: 'green', word: 'Green', zh: '绿色', audioUrl: '/audio/green.mp3', accentColor: '#22C55E' },
      { id: 'pink', word: 'Pink', zh: '粉色', audioUrl: '/audio/pink.mp3', accentColor: '#EC4899' },
      { id: 'purple', word: 'Purple', zh: '紫色', audioUrl: '/audio/purple.mp3', accentColor: '#8B5CF6' },
      { id: 'black', word: 'Black', zh: '黑色', audioUrl: '/audio/black.mp3', accentColor: '#1E293B' },
      { id: 'white', word: 'White', zh: '白色', audioUrl: '/audio/white.mp3', accentColor: '#94A3B8' },
    ],
  },
];

export const ALL_WORDS: WordItem[] = THEMES.flatMap((theme) => theme.words);

export const WORD_BY_ID: Record<WordId, WordItem> = Object.fromEntries(
  ALL_WORDS.map((item) => [item.id, item]),
) as Record<WordId, WordItem>;
