'use client'

import Image from 'next/image'
import { useState } from 'react'
import { MapPin, Navigation } from '@/components/ui/icons'
import { organization } from '@/data/organization'
import {
  getYandexMapAppUrl,
  getYandexMapViewUrl,
  getYandexMapWidgetUrl,
  getYandexStaticMapUrl,
} from '@/lib/yandex-maps'

const mapHeightClass = 'min-h-[320px] sm:min-h-[400px] lg:min-h-0'

function MapOverlayLink({
  href,
  label,
}: {
  href: string
  label: string
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/50 via-black/20 to-transparent p-4">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto inline-flex max-w-full items-start gap-2 rounded-2xl bg-white px-4 py-3 text-left shadow-xl shadow-foreground/5 transition-colors hover:bg-sun-cream"
      >
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun-orange" />
        <span className="min-w-0">
          <span className="block text-sm font-bold leading-snug text-sun-dark">
            {organization.address}
          </span>
          <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-sun-teal-dark">
            <Navigation className="h-3.5 w-3.5" />
            {label}
          </span>
        </span>
      </a>
    </div>
  )
}

export function YandexMap({ className = '' }: { className?: string }) {
  const [staticMapFailed, setStaticMapFailed] = useState(false)
  const mapRouteUrl = getYandexMapAppUrl()
  const mapViewUrl = getYandexMapViewUrl()
  const staticMapUrl = getYandexStaticMapUrl(650, 400)

  return (
    <div className={`relative h-full w-full ${mapHeightClass} ${className}`}>
      <div className="absolute inset-0 overflow-hidden md:hidden">
        {!staticMapFailed ? (
          <Image
            src={staticMapUrl}
            alt={`Карта: ${organization.address}`}
            fill
            className="object-cover"
            sizes="100vw"
            unoptimized
            onError={() => setStaticMapFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sun-teal-light to-sun-teal/20 px-6 text-center">
            <MapPin className="mb-3 h-10 w-10 text-sun-teal-dark" />
            <p className="text-body font-semibold text-sun-dark">{organization.address}</p>
          </div>
        )}
        <MapOverlayLink href={mapRouteUrl} label="Построить маршрут" />
      </div>

      <iframe
        title="Карта Sun School"
        src={getYandexMapWidgetUrl()}
        className="hidden h-full w-full border-0 md:block"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />

      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <MapOverlayLink href={mapRouteUrl} label="Построить маршрут" />
      </div>

      <a
        href={mapViewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-4 top-4 z-10 hidden rounded-full bg-white px-3 py-1.5 text-xs font-bold text-sun-teal-dark shadow-xl shadow-foreground/5 transition-colors hover:bg-sun-cream md:inline-flex"
      >
        Открыть карту
      </a>
    </div>
  )
}
