import { nbspDeep } from '@/utils/nbsp'

export const newGames = nbspDeep([
  {
    slug: 'count', title: 'Яблочный счёт', topic: 'Счёт',
    description: 'Сложи яблоки из двух корзинок и выбери число.',
    art: '🍎', color: 'bg-[#e1f4ea]',
  },
  {
    slug: 'animals', title: 'Кто это по-английски?', topic: 'Английский',
    description: 'Узнай английское слово и найди нужного зверя.',
    art: '🦊', color: 'bg-[#ffead5]',
  },
  {
    slug: 'pairs', title: 'Найди пару', topic: 'Память',
    description: 'Открывай по две карточки и ищи одинаковые картинки.',
    art: '🦋', color: 'bg-[#eae1fa]',
  },
] as const)
