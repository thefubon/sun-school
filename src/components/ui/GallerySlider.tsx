'use client'

import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from '@/components/ui/icons'
import { Button } from '@/components/ui/Button'
import { gallerySlides } from '@/data/gallery'
import { LazyImage } from '@/components/ui/LazyImage'

export function GallerySlider() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    const track = trackRef.current
    if (!track) return

    const slide = track.querySelector<HTMLElement>('[data-slide]')
    const gap = parseFloat(getComputedStyle(track).columnGap)
    const amount = slide ? slide.offsetWidth + gap : track.clientWidth * 0.85

    track.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return (
    <div>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-[var(--gallery-inset)] px-[var(--gallery-inset)] pb-8 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] md:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {gallerySlides.map((slide) => (
          <div
            key={slide.id}
            data-slide
            className="w-[min(76vw,380px)] shrink-0 snap-start"
          >
            <figure className="rounded-3xl bg-white shadow-xl shadow-foreground/5">
              <div className="overflow-hidden rounded-t-3xl">
                <LazyImage
                  src={slide.image}
                  alt={slide.alt}
                  className="aspect-[4/5] w-full"
                  imageClassName="object-cover object-center"
                  sizes="380px"
                />
              </div>
              <figcaption className="px-5 py-4 text-center">
                <p className="text-body font-bold text-sun-dark">{slide.title}</p>
              </figcaption>
            </figure>
          </div>
        ))}
      </div>

      <div className="mt-6 hidden justify-center gap-2 sm:flex">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Предыдущий слайд"
          onClick={() => scroll('left')}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Следующий слайд"
          onClick={() => scroll('right')}
        >
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
