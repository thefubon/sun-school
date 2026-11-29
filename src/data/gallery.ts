import { nbspDeep } from '@/utils/nbsp'

export interface GallerySlide {
  id: string
  image: string
  alt: string
  title: string
}

export const gallerySlides = nbspDeep([
  {
    id: 'outdoor',
    image: '/assets/images/restored/gallery-outdoor.png',
    alt: 'Дети на прогулке и групповой игре',
    title: 'Прогулки и игры на свежем воздухе',
  },
  {
    id: 'sport',
    image: '/assets/images/restored/gallery-sport.png',
    alt: 'Дети на спортивном занятии с ракетками',
    title: 'Активные игры и спорт',
  },
  {
    id: 'science',
    image: '/assets/images/restored/gallery-science.png',
    alt: 'Ребёнок на увлекательном эксперименте',
    title: 'Увлекательные эксперименты',
  },
  {
    id: 'celebration',
    image: '/assets/images/restored/gallery-celebration.png',
    alt: 'Семья с ребёнком на празднике в Sun Lilia',
    title: 'Семейные мероприятия',
  },
] satisfies GallerySlide[])
