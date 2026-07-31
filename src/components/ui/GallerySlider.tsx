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
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-pl-4 scroll-pr-4 px-4 pb-8 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] md:gap-6 md:scroll-pl-3 md:scroll-pr-3 md:px-3 lg:px-4 [&::-webkit-scrollbar]:hidden"
      >
        {gallerySlides.map((slide) => (
          <div
            key={slide.id}
            data-slide
            className="w-[min(85vw,420px)] shrink-0 snap-start p-2 sm:w-[380px]"
          >
            <figure className="rounded-3xl bg-white shadow-xl shadow-foreground/5 ring-1 ring-foreground/5">
              <div className="overflow-hidden rounded-t-3xl">
                <LazyImage
                  src={slide.image}
                  alt={slide.alt}
                  className="aspect-[4/5] w-full"
                  imageClassName="object-cover object-center"
                  sizes="380px"
                />
              </div>
              <figcaption className="px-5 py-4">
                <p className="text-body font-bold text-sun-dark">{slide.title}</p>
              </figcaption>
            </figure>
          </div>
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
