const PAL = {
  oceanic: ['Oceanic Sound', '#0B1F2B', '#14A3A3', '#8C7BF6', '#E6E9F2'],
  vinyl: ['Vinyl Retro', '#35191E', '#B5533F', '#D9A441', '#F2E3CC'],
  neon: ['Neon Stage', '#100B26', '#6D28D9', '#F43FD0', '#EDE9FF'],
  forest: ['Forest Studio', '#1C2924', '#2F7D62', '#9DBF8A', '#EFE8D4'],
  sunset: ['Sunset Jam', '#3B1D2E', '#D9604C', '#E9A15B', '#FBE9D7']
};

const KEY = 'brandbook-draft';

const DEF = {
  name: 'SONORA',
  slogan: 'Музыка начинается с тебя',
  logoVariant: 'h',
  logoAlign: 'center',
  logoSize: 100,
  brandNameSize: 100,
  audience: 'Музыканты от 16 до 35 лет: начинающие исполнители, любители, профессионалы и создатели домашних студий.',
  goal: 'Помочь каждому найти свой звук, выбрать подходящий инструмент и сделать следующий шаг в музыке.',
  character: 'Современный, творческий, энергичный, открытый и вдохновляющий.',
  palette: 'oceanic',
  font: 'Unbounded',
  size: 100,
  weight: 600,
  poster: 'a',
  card: 'a'
};

let S = { ...DEF };
let STORAGE_AVAILABLE = true;

try {
  const d = JSON.parse(localStorage.getItem(KEY)) || {};

  for (const k in DEF) {
    if (typeof d[k] === typeof DEF[k]) {
      S[k] = d[k];
    }
  }
} catch (e) {
  STORAGE_AVAILABLE = false;
}

if (!PAL[S.palette]) {
  S.palette = DEF.palette;
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
    STORAGE_AVAILABLE = true;
  } catch (e) {
    STORAGE_AVAILABLE = false;
  }
}
