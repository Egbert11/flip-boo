export type PreKWordId =
  // Vehicles (8)
  | 'car' | 'bus' | 'train' | 'plane' | 'boat' | 'bike' | 'truck' | 'rocket'
  // Animals (10)
  | 'cat' | 'dog' | 'duck' | 'frog' | 'bear' | 'lion' | 'pig' | 'cow' | 'rabbit' | 'elephant'
  // Fruits (8)
  | 'apple' | 'banana' | 'orange' | 'grape' | 'pear' | 'peach' | 'watermelon' | 'strawberry'
  // Colors (8)
  | 'red' | 'blue' | 'yellow' | 'green' | 'pink' | 'purple' | 'black' | 'white'
  // Numbers (10)
  | 'one' | 'two' | 'three' | 'four' | 'five' | 'six' | 'seven' | 'eight' | 'nine' | 'ten'
  // Body (8)
  | 'eye' | 'ear' | 'nose' | 'mouth' | 'hand' | 'foot' | 'head' | 'tooth'
  // Food & Drinks (8)
  | 'milk' | 'bread' | 'cake' | 'egg' | 'water' | 'juice' | 'rice' | 'icecream'
  // Family (7)
  | 'mom' | 'dad' | 'baby' | 'grandma' | 'grandpa' | 'sister' | 'brother'
  // Nature & Weather (9)
  | 'sun' | 'moon' | 'star' | 'cloud' | 'rain' | 'snow' | 'tree' | 'flower' | 'rainbow'
  // Shapes (6)
  | 'circle' | 'square' | 'triangle' | 'heart' | 'diamond' | 'oval'
  // Toys & Clothes (8)
  | 'ball' | 'doll' | 'robot' | 'kite' | 'hat' | 'shoe' | 'shirt' | 'coat'
  // Actions (10)
  | 'run' | 'jump' | 'sleep' | 'eat' | 'drink' | 'smile' | 'clap' | 'dance' | 'swim' | 'read';

export type PreKThemeId =
  | 'vehicles'
  | 'animals'
  | 'fruits'
  | 'colors'
  | 'numbers'
  | 'body'
  | 'food'
  | 'family'
  | 'nature'
  | 'shapes'
  | 'toys'
  | 'actions';

export interface PreKWordItem {
  id: PreKWordId;
  word: string;
  zh: string;
  audioUrl: string;
  accentColor: string;
}

export interface PreKThemePack {
  id: PreKThemeId;
  titleEn: string;
  titleZh: string;
  coverWordId: PreKWordId;
  cardBg: string;
  cardBorder: string;
  badgeBg: string;
  accent: string;
  words: PreKWordItem[];
}

const w = (id: PreKWordId, word: string, zh: string, accentColor: string): PreKWordItem => ({
  id,
  word,
  zh,
  audioUrl: `/audio/prek/${id}.mp3`,
  accentColor,
});

export const PREK_THEMES: PreKThemePack[] = [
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
      w('car', 'Car', '小汽车', '#EF4444'),
      w('bus', 'Bus', '公交车', '#F59E0B'),
      w('train', 'Train', '小火车', '#10B981'),
      w('plane', 'Plane', '飞机', '#3B82F6'),
      w('boat', 'Boat', '小船', '#06B6D4'),
      w('bike', 'Bike', '自行车', '#8B5CF6'),
      w('truck', 'Truck', '大卡车', '#F97316'),
      w('rocket', 'Rocket', '小火箭', '#EC4899'),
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
      w('cat', 'Cat', '小猫', '#F97316'),
      w('dog', 'Dog', '小狗', '#D97706'),
      w('duck', 'Duck', '小鸭', '#EAB308'),
      w('frog', 'Frog', '青蛙', '#22C55E'),
      w('bear', 'Bear', '小熊', '#B45309'),
      w('lion', 'Lion', '狮子', '#F59E0B'),
      w('pig', 'Pig', '小猪', '#EC4899'),
      w('cow', 'Cow', '奶牛', '#64748B'),
      w('rabbit', 'Rabbit', '小兔', '#F472B6'),
      w('elephant', 'Elephant', '大象', '#60A5FA'),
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
      w('apple', 'Apple', '苹果', '#EF4444'),
      w('banana', 'Banana', '香蕉', '#EAB308'),
      w('orange', 'Orange', '橙子', '#F97316'),
      w('grape', 'Grape', '葡萄', '#8B5CF6'),
      w('pear', 'Pear', '梨子', '#84CC16'),
      w('peach', 'Peach', '桃子', '#FB7185'),
      w('watermelon', 'Watermelon', '西瓜', '#10B981'),
      w('strawberry', 'Strawberry', '草莓', '#E11D48'),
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
      w('red', 'Red', '红色', '#EF4444'),
      w('blue', 'Blue', '蓝色', '#3B82F6'),
      w('yellow', 'Yellow', '黄色', '#EAB308'),
      w('green', 'Green', '绿色', '#22C55E'),
      w('pink', 'Pink', '粉色', '#EC4899'),
      w('purple', 'Purple', '紫色', '#8B5CF6'),
      w('black', 'Black', '黑色', '#1E293B'),
      w('white', 'White', '白色', '#94A3B8'),
    ],
  },
  {
    id: 'numbers',
    titleEn: 'Numbers',
    titleZh: '数字王国',
    coverWordId: 'five',
    cardBg: 'from-indigo-100 to-sky-50',
    cardBorder: 'border-indigo-300',
    badgeBg: 'bg-indigo-500',
    accent: '#6366F1',
    words: [
      w('one', 'One', '一', '#EF4444'),
      w('two', 'Two', '二', '#F97316'),
      w('three', 'Three', '三', '#EAB308'),
      w('four', 'Four', '四', '#22C55E'),
      w('five', 'Five', '五', '#06B6D4'),
      w('six', 'Six', '六', '#3B82F6'),
      w('seven', 'Seven', '七', '#6366F1'),
      w('eight', 'Eight', '八', '#8B5CF6'),
      w('nine', 'Nine', '九', '#EC4899'),
      w('ten', 'Ten', '十', '#F43F5E'),
    ],
  },
  {
    id: 'body',
    titleEn: 'Body',
    titleZh: '身体部位',
    coverWordId: 'hand',
    cardBg: 'from-orange-100 to-yellow-50',
    cardBorder: 'border-orange-300',
    badgeBg: 'bg-orange-500',
    accent: '#F97316',
    words: [
      w('eye', 'Eye', '眼睛', '#3B82F6'),
      w('ear', 'Ear', '耳朵', '#F59E0B'),
      w('nose', 'Nose', '鼻子', '#FB7185'),
      w('mouth', 'Mouth', '嘴巴', '#EF4444'),
      w('hand', 'Hand', '手', '#F97316'),
      w('foot', 'Foot', '脚', '#10B981'),
      w('head', 'Head', '头', '#8B5CF6'),
      w('tooth', 'Tooth', '牙齿', '#06B6D4'),
    ],
  },
  {
    id: 'food',
    titleEn: 'Food & Drinks',
    titleZh: '美味食物',
    coverWordId: 'cake',
    cardBg: 'from-yellow-100 to-amber-50',
    cardBorder: 'border-yellow-300',
    badgeBg: 'bg-yellow-500',
    accent: '#EAB308',
    words: [
      w('milk', 'Milk', '牛奶', '#38BDF8'),
      w('bread', 'Bread', '面包', '#D97706'),
      w('cake', 'Cake', '蛋糕', '#EC4899'),
      w('egg', 'Egg', '鸡蛋', '#F59E0B'),
      w('water', 'Water', '水', '#0EA5E9'),
      w('juice', 'Juice', '果汁', '#FB923C'),
      w('rice', 'Rice', '米饭', '#64748B'),
      w('icecream', 'Ice Cream', '冰淇淋', '#F43F5E'),
    ],
  },
  {
    id: 'family',
    titleEn: 'Family',
    titleZh: '温馨家人',
    coverWordId: 'baby',
    cardBg: 'from-pink-100 to-rose-50',
    cardBorder: 'border-pink-300',
    badgeBg: 'bg-pink-500',
    accent: '#EC4899',
    words: [
      w('mom', 'Mom', '妈妈', '#EC4899'),
      w('dad', 'Dad', '爸爸', '#3B82F6'),
      w('baby', 'Baby', '宝宝', '#F59E0B'),
      w('grandma', 'Grandma', '奶奶/外婆', '#8B5CF6'),
      w('grandpa', 'Grandpa', '爷爷/外公', '#64748B'),
      w('sister', 'Sister', '姐妹', '#F43F5E'),
      w('brother', 'Brother', '兄弟', '#10B981'),
    ],
  },
  {
    id: 'nature',
    titleEn: 'Nature',
    titleZh: '自然天气',
    coverWordId: 'rainbow',
    cardBg: 'from-emerald-100 to-teal-50',
    cardBorder: 'border-emerald-300',
    badgeBg: 'bg-emerald-500',
    accent: '#10B981',
    words: [
      w('sun', 'Sun', '太阳', '#F59E0B'),
      w('moon', 'Moon', '月亮', '#EAB308'),
      w('star', 'Star', '星星', '#FBBF24'),
      w('cloud', 'Cloud', '云朵', '#38BDF8'),
      w('rain', 'Rain', '下雨', '#0EA5E9'),
      w('snow', 'Snow', '下雪', '#60A5FA'),
      w('tree', 'Tree', '大树', '#16A34A'),
      w('flower', 'Flower', '花朵', '#EC4899'),
      w('rainbow', 'Rainbow', '彩虹', '#8B5CF6'),
    ],
  },
  {
    id: 'shapes',
    titleEn: 'Shapes',
    titleZh: '趣味形状',
    coverWordId: 'heart',
    cardBg: 'from-cyan-100 to-sky-50',
    cardBorder: 'border-cyan-300',
    badgeBg: 'bg-cyan-500',
    accent: '#06B6D4',
    words: [
      w('circle', 'Circle', '圆形', '#3B82F6'),
      w('square', 'Square', '正方形', '#22C55E'),
      w('triangle', 'Triangle', '三角形', '#F59E0B'),
      w('heart', 'Heart', '爱心', '#EF4444'),
      w('diamond', 'Diamond', '菱形', '#8B5CF6'),
      w('oval', 'Oval', '椭圆形', '#EC4899'),
    ],
  },
  {
    id: 'toys',
    titleEn: 'Toys & Clothes',
    titleZh: '玩具衣物',
    coverWordId: 'robot',
    cardBg: 'from-fuchsia-100 to-purple-50',
    cardBorder: 'border-fuchsia-300',
    badgeBg: 'bg-fuchsia-500',
    accent: '#D946EF',
    words: [
      w('ball', 'Ball', '球', '#EF4444'),
      w('doll', 'Doll', '玩偶', '#EC4899'),
      w('robot', 'Robot', '机器人', '#6366F1'),
      w('kite', 'Kite', '风筝', '#F59E0B'),
      w('hat', 'Hat', '帽子', '#0EA5E9'),
      w('shoe', 'Shoe', '鞋子', '#10B981'),
      w('shirt', 'Shirt', '衬衫', '#3B82F6'),
      w('coat', 'Coat', '外套', '#8B5CF6'),
    ],
  },
  {
    id: 'actions',
    titleEn: 'Actions',
    titleZh: '日常动作',
    coverWordId: 'jump',
    cardBg: 'from-lime-100 to-emerald-50',
    cardBorder: 'border-lime-300',
    badgeBg: 'bg-lime-600',
    accent: '#65A30D',
    words: [
      w('run', 'Run', '跑', '#EF4444'),
      w('jump', 'Jump', '跳', '#F59E0B'),
      w('sleep', 'Sleep', '睡觉', '#6366F1'),
      w('eat', 'Eat', '吃', '#EC4899'),
      w('drink', 'Drink', '喝', '#0EA5E9'),
      w('smile', 'Smile', '微笑', '#FBBF24'),
      w('clap', 'Clap', '拍手', '#F97316'),
      w('dance', 'Dance', '跳舞', '#A855F7'),
      w('swim', 'Swim', '游泳', '#06B6D4'),
      w('read', 'Read', '阅读', '#10B981'),
    ],
  },
];

export const ALL_PREK_WORDS: PreKWordItem[] = PREK_THEMES.flatMap((theme) => theme.words);

export const PREK_WORD_BY_ID: Record<PreKWordId, PreKWordItem> = Object.fromEntries(
  ALL_PREK_WORDS.map((item) => [item.id, item]),
) as Record<PreKWordId, PreKWordItem>;
