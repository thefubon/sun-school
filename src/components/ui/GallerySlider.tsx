'use client'

import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from '@/components/ui/icons'
import { gallerySlides } from '@/data/gallery'
import { LazyImage } from '@/components/ui/LazyImage'

export function GallerySlider() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    const track = trackRef.current
    if (!track) return

    const slide = track.querySelector<HTMLElement>('[data-slide]')
    const gap = 24
    const amount = slide ? slide.offsetWidth + gap : track.clientWidth * 0.85

    track.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    })
  }

  return (
    <div>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {gallerySlides.map((slide) => (
          <figure
            key={slide.id}
            data-slide
            className="w-[min(85vw,420px)] shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-lg shadow-sun-teal/10 ring-1 ring-black/5 sm:w-[380px]"
          >
            <LazyImage
              src={slide.image}
              alt={slide.alt}
              className="aspect-[4/3] w-full"
              sizes="380px"
            />
            <figcaption className="px-5 py-4">
              <p className="text-body font-bold text-sun-dark">{slide.title}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-6 hidden justify-center gap-2 sm:flex">
        <button
          type="button"
          aria-label="Предыдущий слайд"
          onClick={() => scroll('left')}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-sun-dark transition-colors hover:border-sun-teal/30 hover:bg-sun-teal-light"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Следующий слайд"
          onClick={() => scroll('right')}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-sun-dark transition-colors hover:border-sun-teal/30 hover:bg-sun-teal-light"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
