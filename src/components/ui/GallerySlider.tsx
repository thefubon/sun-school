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
    <div className="md:mx-auto md:max-w-7xl md:px-6 lg:px-8">
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain scroll-pl-4 scroll-pr-4 pb-8 [-ms-overflow-style:none] [scrollbar-width:none] md:scroll-pl-0 md:scroll-pr-0 [&::-webkit-scrollbar]:hidden"
      >
        {gallerySlides.map((slide) => (
          <figure
            key={slide.id}
            data-slide
            className="w-[min(85vw,420px)] shrink-0 snap-start rounded-3xl bg-white shadow-lg shadow-sun-teal/10 ring-1 ring-black/5 first:ml-4 last:mr-4 sm:w-[380px] md:first:ml-0 md:last:mr-0"
          >
            <div className="overflow-hidden rounded-t-3xl">
              <LazyImage
                src={slide.image}
                alt={slide.alt}
                className="aspect-[4/3] w-full"
                sizes="380px"
              />
            </div>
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
