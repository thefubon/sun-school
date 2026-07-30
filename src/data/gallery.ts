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
    image: '/assets/images/gallery/gallery-outdoor.jpg',
    alt: 'Дети на прогулке и групповой игре',
    title: 'Прогулки и игры на свежем воздухе',
  },
  {
    id: 'sport',
    image: '/assets/images/gallery/gallery-sport.jpg',
    alt: 'Дети на спортивном занятии с ракетками',
    title: 'Активные игры и спорт',
  },
  {
    id: 'science',
    image: '/assets/images/gallery/gallery-science.jpg',
    alt: 'Дети рисуют пальчиками на творческом занятии',
    title: 'Творчество и рисование',
  },
  {
    id: 'celebration',
    image: '/assets/images/gallery/gallery-celebration.jpg',
    alt: 'Семейный праздник в Sun School',
    title: 'Семейные праздники и мероприятия',
  },
] satisfies GallerySlide[])
